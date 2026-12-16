// The strip shares one canvas. Only the active project uploads a texture.
export function projectReveal() {
  const canvas = document.createElement("canvas");
  canvas.className = "work-reveal";
  canvas.setAttribute("aria-hidden", "true");
  const gl = canvas.getContext("webgl2", { antialias: false, depth: false });
  if (!gl) return;
  const program = gl.createProgram();
  if (!program) return;

  function shader(type: number, source: string) {
    const part = gl!.createShader(type)!;
    gl!.shaderSource(part, source);
    gl!.compileShader(part);
    gl!.attachShader(program!, part);
    gl!.deleteShader(part);
  }

  shader(gl.VERTEX_SHADER, `#version 300 es
    out vec2 uv;
    void main() {
      vec2 pos = vec2(gl_VertexID == 1 ? 2. : 0., gl_VertexID == 2 ? 2. : 0.);
      uv = vec2(pos.x, 1. - pos.y);
      gl_Position = vec4(pos * 2. - 1., 0., 1.);
    }`);
  shader(gl.FRAGMENT_SHADER, `#version 300 es
    precision highp float;
    in vec2 uv;
    out vec4 pixel;
    uniform sampler2D photo;
    uniform vec2 origin, crop;
    uniform float progress, aspect;
    void main() {
      vec2 dir = uv - origin;
      float d = length(dir * vec2(aspect, 1.));
      float edge = d - mix(-.12, length(max(origin, 1. - origin) * vec2(aspect, 1.)) + .24, progress);
      float wave = exp(-36. * abs(edge + .07));
      vec2 pos = uv - dir * (.065 * wave + .055 * (1. - progress));
      float alpha = 1. - smoothstep(-.13, .015, edge);
      vec3 rgb = texture(photo, (pos - .5) * crop + .5).rgb;
      pixel = vec4(rgb * alpha, alpha);
    }`);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const progress = uniform("progress");
  const origin = uniform("origin");
  const crop = uniform("crop");
  const aspect = uniform("aspect");
  let request = 0;
  let frame = 0;
  let amount = 0;

  function animate(target: number) {
    cancelAnimationFrame(frame);
    const start = performance.now();
    const from = amount;
    function draw(now: number) {
      const t = Math.min(1, (now - start) / (target ? 620 : 390));
      amount = from + (target - from) * (t * t * (3 - 2 * t));
      gl!.uniform1f(progress, amount);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
      if (t < 1) frame = requestAnimationFrame(draw);
      else if (!target) canvas.remove();
    }
    frame = requestAnimationFrame(draw);
  }

  return {
    async show(host: HTMLElement, url: string, x: number, y: number) {
      const token = ++request;
      const image = new Image();
      image.src = url;
      try { await image.decode(); } catch { return; }
      if (request !== token || !host.isConnected || gl.isContextLost()) return;
      const ratio = host.clientWidth / host.clientHeight;
      const fit = ratio / (image.width / image.height);
      canvas.width = Math.round(host.clientWidth * Math.min(1.5, devicePixelRatio));
      canvas.height = Math.round(canvas.width / ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.uniform1f(aspect, ratio);
      gl.uniform2f(crop, Math.min(1, fit), Math.min(1, 1 / fit));
      gl.uniform2f(origin, x, y);
      host.append(canvas);
      amount = 0;
      animate(1);
    },
    hide() {
      request++;
      if (canvas.isConnected) animate(0);
    },
    dispose() {
      request++;
      cancelAnimationFrame(frame);
      canvas.remove();
      gl.deleteTexture(texture);
      gl.deleteProgram(program);
    },
  };
}

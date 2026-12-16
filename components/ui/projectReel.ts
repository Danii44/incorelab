import {
  Mesh, PerspectiveCamera, PlaneGeometry, Scene, ShaderMaterial,
  SRGBColorSpace, TextureLoader, WebGLRenderer,
} from "three";

// Each preview spans one arc of the same cylinder.
const vertexShader = `
  uniform float offset;
  uniform float spacing;
  varying vec2 vUv;
  varying float angle;
  void main() {
    vUv = uv;
    angle = offset + position.y * spacing * .947;
    float radius = 1. / (spacing * .947);
    vec3 point = vec3(position.x, radius * sin(angle), radius * (cos(angle) - 1.));
    gl_Position = projectionMatrix * modelViewMatrix * vec4(point, 1.);
  }
`;

const fragmentShader = `
  uniform sampler2D preview;
  varying vec2 vUv;
  varying float angle;
  void main() {
    vec2 corner = abs(vUv - .5) * vec2(2., 1.) - vec2(.961, .461);
    float edge = length(max(corner, 0.)) + min(max(corner.x, corner.y), 0.) - .039;
    float feather = max(fwidth(edge), .001);
    if (edge > feather) discard;
    float facing = max(cos(angle), 0.);
    vec3 photo = texture2D(preview, vUv).rgb;
    float light = .04 + .96 * pow(facing, 5.);
    float gloss = .052 * pow(max(0., cos(angle * 2.8 + vUv.x * .68 - 1.84)), 14.);
    vec3 color = photo * light + vec3(.74, .78, 1.) * gloss;
    float rim = smoothstep(-.005 - feather, -.004, edge);
    vec3 metal = mix(vec3(.09, .09, .12), vec3(.72,.75,.85), pow(abs(sin(5. * vUv.x + angle)), 4.));
    gl_FragColor = vec4(mix(color, metal * light, rim), 1. - smoothstep(-feather, feather, edge));
    #include <colorspace_fragment>
  }
`;

export interface Reel {
  move: (position: number) => void;
  dispose: () => void;
}

export function createReel(
  canvas: HTMLCanvasElement,
  sources: string[],
  onReady: () => void,
  onError: () => void,
): Reel | null {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return null;
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, .1, 30);
  const geometry = new PlaneGeometry(2, 1, 1, 64);
  const loader = new TextureLoader();
  const spacing = 2 * Math.PI / sources.length;
  let pending = sources.length;
  let disposed = false;
  let visible = true;
  let frame = 0;
  let previousTime = 0;
  let target = 0;
  let current = -.55;
  let pointerX = 0;
  let pointerY = 0;
  let scroll = 0;
  let tilt = 0;
  let pitch = 0;
  let compact = false;

  const panels = sources.map(url => {
    const texture = loader.load(url, () => {
      if (disposed || --pending > 0) return;
      onReady();
      requestDraw();
    }, undefined, () => { if (!disposed) onError(); });
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    const material = new ShaderMaterial({
      vertexShader, fragmentShader, transparent: true,
      uniforms: { preview: { value: texture }, offset: { value: 0 }, spacing: { value: spacing } },
    });
    const panel = new Mesh(geometry, material);
    scene.add(panel);
    return panel;
  });

  function requestDraw() {
    if (!disposed && visible && !pending && !frame) frame = requestAnimationFrame(draw);
  }

  function draw(time: number) {
    frame = 0;
    if (!visible || disposed) return;
    const seconds = Math.min((time - previousTime) / 1000, .05);
    previousTime = time;
    const follow = 1 - Math.exp(-seconds * 6);
    current += (target - current) * follow;
    tilt += (pointerX - tilt) * follow;
    pitch += (pointerY - pitch) * follow;
    scene.rotation.set(0, (compact ? -.14 : -.29) + tilt * .09, .18 - pitch * .04, "ZYX");
    panels.forEach((panel, i) => {
      const angle = (current - i + scroll * .8) * spacing + pitch * .055;
      panel.visible = Math.cos(angle) > -.18;
      panel.material.uniforms.offset.value = angle;
    });
    renderer.render(scene, camera);
    if (Math.abs(target - current) + Math.abs(pointerX - tilt) + Math.abs(pointerY - pitch) > .0005) requestDraw();
  }

  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    compact = window.innerWidth <= 960;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.position.z = Math.max(1.205 / camera.aspect, compact ? .85 : 1.08) / Math.tan(Math.PI / 12);
    camera.updateProjectionMatrix();
    requestDraw();
  }

  function track(event: PointerEvent) {
    if (event.pointerType !== "mouse" || !visible) return;
    pointerX = 2 * event.clientX / window.innerWidth - 1;
    pointerY = 2 * event.clientY / window.innerHeight - 1;
    requestDraw();
  }

  function onScroll() {
    if (!visible) return;
    scroll = Math.min(window.scrollY / window.innerHeight, 1);
    requestDraw();
  }

  const viewport = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    onScroll();
  });
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  viewport.observe(canvas);
  window.addEventListener("pointermove", track);
  window.addEventListener("scroll", onScroll, { passive: true });
  resize();

  return {
    move(position) { target = position; requestDraw(); },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", track);
      window.removeEventListener("scroll", onScroll);
      viewport.disconnect();
      observer.disconnect();
      panels.forEach(({ material }) => {
        material.uniforms.preview.value.dispose();
        material.dispose();
      });
      geometry.dispose();
      renderer.dispose();
    },
  };
}

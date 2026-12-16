import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

export async function createShoe(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!gl) throw new Error("WebGL unavailable");
  const gltf = await new GLTFLoader().loadAsync("/images/commerce/studio-shoe.glb");
  const materials: THREE.MeshStandardMaterial[] = await Promise.all(
    [0, 1, 2].map(index => gltf.parser.getDependency("material", index))
  );
  const renderer = new THREE.WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true });
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, .01, 5);
  camera.position.z = 1;
  const pivot = new THREE.Group();
  const model = gltf.scene;
  const bounds = new THREE.Box3().setFromObject(model);
  model.position.sub(bounds.getCenter(new THREE.Vector3()));
  pivot.add(model);
  scene.add(pivot, new THREE.HemisphereLight(0xffffff, 0xe2ddff, 1.65));
  const key = new THREE.DirectionalLight(0xfff7ef, 2.2);
  key.position.set(-3, 5, 4);
  const rim = new THREE.DirectionalLight(0xe6eaff, 2.9);
  rim.position.set(3, 3, -4);
  scene.add(key, rim);
  const mesh = model.getObjectByName("Shoe") as THREE.Mesh;
  let target = 0;
  let yaw = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : -.85;
  let frame = 0;

  function draw() {
    cancelAnimationFrame(frame);
    yaw += (target - yaw) * .17;
    if (Math.abs(target - yaw) > .001) frame = requestAnimationFrame(draw);
    else yaw = target;
    pivot.rotation.set(.24, yaw - .37, -.21, "ZXY");
    renderer.render(scene, camera);
  }

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    const scale = Math.max(.174 / w, .121 / h);
    camera.right = w * scale;
    camera.left = -camera.right;
    camera.top = h * scale;
    camera.bottom = -camera.top;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(2, devicePixelRatio));
    renderer.setSize(w, h, false);
    draw();
  }

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  return {
    update(degrees: number, color: number) {
      mesh.material = materials[color];
      target = THREE.MathUtils.degToRad(degrees);
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) yaw = target;
      draw();
    },
    dispose() {
      observer.disconnect();
      cancelAnimationFrame(frame);
      mesh.geometry.dispose();
      const textures = new Set<THREE.Texture>();
      for (const material of materials) {
        for (const value of Object.values(material)) if (value instanceof THREE.Texture) textures.add(value);
        material.dispose();
      }
      for (const texture of textures) {
        if (typeof ImageBitmap !== "undefined" && texture.image instanceof ImageBitmap) texture.image.close();
        texture.dispose();
      }
      renderer.dispose();
    },
  };
}

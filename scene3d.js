import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

/**
 * Initializes an interactive 3D WebGL scene on the provided <canvas>.
 * Supports 'hero' (interactive sculpture + ring + particles) and 'ambient' (particles).
 */
export function initScene3D(canvas, { mode = "hero" } = {}) {
  if (!canvas) return () => {};

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
  } catch {
    // Graceful fallback: CSS background remains intact if WebGL is disabled
    return () => {};
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0, mode === "hero" ? 6.2 : 7.5);

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xc5cde0, 0.9);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0x22d3ee, 2.4);
  keyLight.position.set(4, 5, 5);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(0x818cf8, 3.2, 20);
  rimLight.position.set(-4, -2, 3);
  scene.add(rimLight);

  // Main 3D Artifact Group (Hero Mode)
  const heroGroup = new THREE.Group();
  if (mode === "hero") {
    const coreGeo = new THREE.IcosahedronGeometry(1.35, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x11182c,
      emissive: 0x0b2a3b,
      roughness: 0.18,
      metalness: 0.72,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
      flatShading: true
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    heroGroup.add(coreMesh);

    const wireGeo = new THREE.IcosahedronGeometry(1.52, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.28
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    heroGroup.add(wireMesh);

    const torusGeo = new THREE.TorusGeometry(2.2, 0.025, 16, 120);
    const torusMat = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.55
    });
    const orbitRing = new THREE.Mesh(torusGeo, torusMat);
    orbitRing.rotation.x = Math.PI / 2.6;
    orbitRing.rotation.y = 0.35;
    heroGroup.add(orbitRing);

    const torusGeo2 = new THREE.TorusGeometry(2.65, 0.015, 12, 120);
    const torusMat2 = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.28
    });
    const orbitRing2 = new THREE.Mesh(torusGeo2, torusMat2);
    orbitRing2.rotation.x = -Math.PI / 3.1;
    orbitRing2.rotation.y = -0.4;
    heroGroup.add(orbitRing2);

    scene.add(heroGroup);
  }

  // Particle Constellation
  const particleCount = mode === "hero" ? 260 : 180;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 14;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0x67e8f9,
    size: 0.04,
    transparent: true,
    opacity: 0.65
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // Responsive Resize & Hero Right-Shift on Desktop
  const updateSize = () => {
    const parent = canvas.parentElement || document.body;
    const width = parent.clientWidth || window.innerWidth;
    const height = parent.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    if (mode === "hero") {
      const isDesktop = width >= 900;
      heroGroup.position.x = isDesktop ? 1.85 : 0;
      heroGroup.position.y = isDesktop ? 0 : 0.45;
      const scale = isDesktop ? 1 : 0.72;
      heroGroup.scale.setScalar(scale);
    }
  };
  updateSize();
  window.addEventListener("resize", updateSize);

  // Pointer Parallax
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  const onPointerMove = (e) => {
    pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
    pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
  };
  window.addEventListener("pointermove", onPointerMove, { passive: true });

  // Render Loop (pauses when tab hidden or reduced-motion active)
  let rafId = 0;
  const clock = new THREE.Clock();

  const renderFrame = () => {
    const elapsed = clock.getElapsedTime();
    pointer.x += (pointer.targetX - pointer.x) * 0.05;
    pointer.y += (pointer.targetY - pointer.y) * 0.05;

    if (!reducedMotion) {
      if (mode === "hero") {
        heroGroup.rotation.y = elapsed * 0.28 + pointer.x * 0.65;
        heroGroup.rotation.x = Math.sin(elapsed * 0.4) * 0.14 + pointer.y * 0.45;
      }
      particles.rotation.y = elapsed * 0.03 + pointer.x * 0.08;
      particles.rotation.x = pointer.y * 0.06;
    }

    renderer.render(scene, camera);
    if (!reducedMotion && !document.hidden) {
      rafId = requestAnimationFrame(renderFrame);
    }
  };

  const onVisibilityChange = () => {
    if (document.hidden) {
      cancelAnimationFrame(rafId);
    } else if (!reducedMotion) {
      clock.getDelta();
      rafId = requestAnimationFrame(renderFrame);
    }
  };
  document.addEventListener("visibilitychange", onVisibilityChange);

  renderFrame();

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener("resize", updateSize);
    window.removeEventListener("pointermove", onPointerMove);
    document.removeEventListener("visibilitychange", onVisibilityChange);
    renderer.dispose();
  };
}
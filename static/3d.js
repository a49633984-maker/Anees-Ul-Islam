(() => {
  if (!window.THREE) {
    console.warn("Three.js could not load.");
    return;
  }

  const THREE = window.THREE;
  const canvas = document.createElement("canvas");
  canvas.id = "scene3d";
  document.body.prepend(canvas);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true
    });
  } catch (e) {
    console.warn("3D graphics unavailable.");
    return;
  }

  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
  renderer.setSize(innerWidth, innerHeight);
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    48, innerWidth / innerHeight, 0.1, 100
  );
  camera.position.z = 15;

  scene.add(new THREE.AmbientLight(0xffffff, 1.8));

  const pinkLight = new THREE.PointLight(0xff397f, 35, 40);
  pinkLight.position.set(-5, 5, 5);
  scene.add(pinkLight);

  const orangeLight = new THREE.PointLight(0xff874b, 30, 40);
  orangeLight.position.set(6, -4, 4);
  scene.add(orangeLight);

  const objects = [];

  function addObject(mesh, x, y, z, speed, scale) {
    mesh.position.set(x, y, z);
    mesh.scale.setScalar(scale);
    scene.add(mesh);
    objects.push({
      mesh,
      baseY: y,
      speed,
      offset: Math.random() * 6.28
    });
  }

  const glass = new THREE.MeshPhysicalMaterial({
    color: 0xff75a5,
    metalness: 0.25,
    roughness: 0.12,
    transmission: 0.55,
    thickness: 1.5,
    transparent: true,
    opacity: 0.78
  });

  const orangeGlass = new THREE.MeshPhysicalMaterial({
    color: 0xffa36f,
    metalness: 0.3,
    roughness: 0.16,
    transmission: 0.45,
    thickness: 1,
    transparent: true,
    opacity: 0.8
  });

  addObject(
    new THREE.Mesh(new THREE.IcosahedronGeometry(1.25, 1), glass),
    -5, 2, -2, 0.45, 1.1
  );

  addObject(
    new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.12, 20, 100), orangeGlass),
    5, 2, -3, 0.35, 1.5
  );

  addObject(
    new THREE.Mesh(new THREE.TorusKnotGeometry(.75, .17, 100, 12), glass),
    4, -3, -2, 0.5, 1
  );

  addObject(
    new THREE.Mesh(new THREE.OctahedronGeometry(1.1, 0), orangeGlass),
    -5, -3, -3, 0.3, 1
  );

  const smallMaterial = new THREE.MeshStandardMaterial({
    color: 0xff9ab8,
    metalness: 0.5,
    roughness: 0.25
  });

  for (let i = 0; i < 24; i++) {
    const size = 0.035 + Math.random() * 0.07;
    const particle = new THREE.Mesh(
      new THREE.SphereGeometry(size, 12, 12),
      smallMaterial
    );

    addObject(
      particle,
      (Math.random() - 0.5) * 18,
      (Math.random() - 0.5) * 12,
      -1 - Math.random() * 7,
      0.15 + Math.random() * 0.3,
      1
    );
  }

  let pointerX = 0;
  let pointerY = 0;

  addEventListener("pointermove", e => {
    pointerX = (e.clientX / innerWidth - 0.5) * 2;
    pointerY = (e.clientY / innerHeight - 0.5) * 2;
  }, { passive: true });

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    objects.forEach((o, i) => {
      o.mesh.rotation.x += 0.002 * o.speed;
      o.mesh.rotation.y += 0.004 * o.speed;
      o.mesh.position.y =
        o.baseY + Math.sin(t * o.speed + o.offset) * 0.22;
    });

    camera.position.x += (pointerX * 0.35 - camera.position.x) * 0.025;
    camera.position.y += (-pointerY * 0.25 - camera.position.y) * 0.025;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }

  addEventListener("resize", () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
  });

  animate();
})();

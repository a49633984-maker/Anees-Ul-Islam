(() => {
  if (!window.THREE) return;

  const THREE = window.THREE;
  const hero = document.querySelector("#3d-experience");
  if (!hero) return;

  const canvas = document.createElement("canvas");
  canvas.id = "scene3d";
  hero.appendChild(canvas);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    });
  } catch (e) {
    return;
  }

  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
  camera.position.z = 13;

  scene.add(new THREE.AmbientLight(0xffffff, 1.5));

  const pinkLight = new THREE.PointLight(0xff398c, 65, 35);
  pinkLight.position.set(-5, 5, 7);
  scene.add(pinkLight);

  const goldLight = new THREE.PointLight(0xffa36d, 55, 35);
  goldLight.position.set(5, -3, 6);
  scene.add(goldLight);

  const pinkGlass = new THREE.MeshPhysicalMaterial({
    color: 0xff4f9b,
    metalness: 0.55,
    roughness: 0.17,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
    transparent: true,
    opacity: 0.9
  });

  const goldMetal = new THREE.MeshPhysicalMaterial({
    color: 0xffa66f,
    metalness: 0.8,
    roughness: 0.2,
    clearcoat: 1
  });

  const objects = [];

  function add(mesh, x, y, scale, speed) {
    mesh.position.set(x, y, -1);
    mesh.scale.setScalar(scale);
    scene.add(mesh);
    objects.push({
      mesh,
      x,
      y,
      speed,
      phase: Math.random() * 6.28
    });
  }

  const knot = new THREE.Mesh(
    new THREE.TorusKnotGeometry(0.85, 0.23, 120, 18, 2, 3),
    goldMetal
  );
  add(knot, 3.5, 1.2, 1.25, 0.8);

  const crystal = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.2, 1),
    pinkGlass
  );
  add(crystal, -3.6, -1.2, 1.1, 0.65);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(1.15, 0.12, 24, 100),
    goldMetal
  );
  add(ring, 4.2, -2, 1.1, 0.9);

  const diamond = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.85, 0),
    pinkGlass
  );
  add(diamond, -4.2, 2, 1, 0.75);

  const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.55, 32, 32),
    goldMetal
  );
  add(sphere, 0, 3, 0.8, 0.5);

  const particles = new THREE.Group();

  for (let i = 0; i < 65; i++) {
    const size = 0.018 + Math.random() * 0.045;
    const p = new THREE.Mesh(
      new THREE.SphereGeometry(size, 10, 10),
      new THREE.MeshBasicMaterial({
        color: i % 2 ? 0xff8ab8 : 0xffc08b
      })
    );

    p.position.set(
      (Math.random() - 0.5) * 17,
      (Math.random() - 0.5) * 9,
      -2 - Math.random() * 5
    );

    particles.add(p);
  }

  scene.add(particles);

  const orbit = new THREE.Mesh(
    new THREE.TorusGeometry(2.1, 0.018, 8, 120),
    new THREE.MeshBasicMaterial({
      color: 0xff8bb5,
      transparent: true,
      opacity: 0.65
    })
  );

  orbit.position.set(3.5, 1.2, -1);
  orbit.rotation.set(0.7, 0.3, 0.5);
  scene.add(orbit);

  let pointerX = 0;
  let pointerY = 0;

  addEventListener("pointermove", e => {
    pointerX = (e.clientX / innerWidth - 0.5) * 2;
    pointerY = (e.clientY / innerHeight - 0.5) * 2;
  }, { passive: true });

  function resize() {
    const w = hero.clientWidth;
    const h = hero.clientHeight;

    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();

    const visibleHeight =
      2 * Math.tan(THREE.MathUtils.degToRad(24)) * camera.position.z;

    const visibleWidth = visibleHeight * camera.aspect;

    objects.forEach((o, i) => {
      const positions = [
        [0.32, 0.23],
        [-0.34, -0.16],
        [0.38, -0.31],
        [-0.37, 0.28],
        [0.02, 0.40]
      ];

      o.x = positions[i][0] * visibleWidth;
      o.y = positions[i][1] * visibleHeight;
      o.mesh.position.x = o.x;
      o.mesh.position.y = o.y;
    });
  }

  resize();
  addEventListener("resize", resize);

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const t = clock.getElapsedTime();

    objects.forEach(o => {
      o.mesh.rotation.x += 0.006 * o.speed;
      o.mesh.rotation.y += 0.009 * o.speed;
      o.mesh.position.y =
        o.y + Math.sin(t * o.speed + o.phase) * 0.17;
    });

    orbit.rotation.x += 0.002;
    orbit.rotation.y += 0.004;
    particles.rotation.y = t * 0.018;

    camera.position.x +=
      (pointerX * 0.3 - camera.position.x) * 0.025;

    camera.position.y +=
      (-pointerY * 0.2 - camera.position.y) * 0.025;

    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  }

  animate();

  // Interactive 3D portrait and cards
  if (matchMedia("(hover:hover)").matches) {
    document.querySelectorAll(
      ".portrait-frame, .feature-card, .value"
    ).forEach(card => {
      card.addEventListener("pointermove", e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;

        card.style.transform =
          `perspective(900px) rotateX(${-y * 12}deg) rotateY(${x * 14}deg) translateZ(8px)`;
      });

      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }
})();

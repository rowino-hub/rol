const sphere = document.getElementById("sphere");
  const COUNT = 140;
  const RADIUS = 130;
  const acrobats = [];

  for (let i = 0; i < COUNT; i++) {
    const el = document.createElement("div");
    el.className = "acrobat";
    sphere.appendChild(el);

    const phi = Math.acos(1 - 2 * Math.random());
    const theta = Math.random() * Math.PI * 2;

    acrobats.push({ el, phi, theta });
  }

  let rotX = 0, rotY = 0, targetX = 0, targetY = 0;

  window.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    targetY = x * 35;
    targetX = -y * 35;
  });

  function animate() {
    rotX += (targetX - rotX) * 0.05;
    rotY += (targetY - rotY) * 0.05;

    sphere.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;

    acrobats.forEach((p, i) => {
      p.theta += 0.002 + i * 0.00001;

      const x = RADIUS * Math.sin(p.phi) * Math.cos(p.theta);
      const y = RADIUS * Math.cos(p.phi);
      const z = RADIUS * Math.sin(p.phi) * Math.sin(p.theta);

      p.el.style.transform = `
        translate3d(${x}px, ${y}px, ${z}px)
        scale(${(z + RADIUS) / (2 * RADIUS) + 0.3})
      `;
    });

    requestAnimationFrame(animate);
  }

  animate();
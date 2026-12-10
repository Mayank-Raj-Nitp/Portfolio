import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const THEME_HEX = {
  cyan: { primary: 0x22d3ee, secondary: 0xa855f7 },
  violet: { primary: 0xc084fc, secondary: 0xec4899 },
  emerald: { primary: 0x34d399, secondary: 0x22d3ee },
  amber: { primary: 0xfbbf24, secondary: 0xf97316 },
};

export default function WebGLBackground({ warp = false, accent = 'cyan' }) {
  const mountRef = useRef(null);
  const coreMatRef = useRef(null);
  const torusMatRef = useRef(null);
  const lineMatRef = useRef(null);
  const warpRef = useRef(warp);

  useEffect(() => {
    warpRef.current = warp;
  }, [warp]);

  useEffect(() => {
    const theme = THEME_HEX[accent] || THEME_HEX.cyan;
    if (coreMatRef.current) coreMatRef.current.color.setHex(theme.primary);
    if (torusMatRef.current) torusMatRef.current.color.setHex(theme.secondary);
    if (lineMatRef.current) lineMatRef.current.color.setHex(theme.primary);
  }, [accent]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const theme = THEME_HEX[accent] || THEME_HEX.cyan;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 36;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 1. Floating 3D Particle Neural Field + Starfield Warp
    const particleCount = 290;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const velocities = [];

    const palette = [
      new THREE.Color('#22d3ee'),
      new THREE.Color('#a855f7'),
      new THREE.Color('#10b981'),
      new THREE.Color('#fbbf24'),
    ];

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 76;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 52;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 44;

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      velocities.push({
        vx: (Math.random() - 0.5) * 0.032,
        vy: (Math.random() - 0.5) * 0.032,
        vz: 0.04 + Math.random() * 0.08,
      });
    }

    const pGeometry = new THREE.BufferGeometry();
    pGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const pMaterial = new THREE.PointsMaterial({
      size: 0.36,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(pGeometry, pMaterial);
    scene.add(points);

    // 2. Wireframe Cyber-Core Icosahedron & Dual Gyro Rings
    const coreGeo = new THREE.IcosahedronGeometry(7.2, 1);
    const coreMat = new THREE.MeshBasicMaterial({
      color: theme.primary,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    coreMatRef.current = coreMat;
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.position.set(14, 2, -8);
    scene.add(coreMesh);

    const torusGeo = new THREE.TorusGeometry(11.8, 0.07, 12, 96);
    const torusMat = new THREE.MeshBasicMaterial({
      color: theme.secondary,
      transparent: true,
      opacity: 0.24,
    });
    torusMatRef.current = torusMat;
    const torusMesh = new THREE.Mesh(torusGeo, torusMat);
    torusMesh.position.copy(coreMesh.position);
    torusMesh.rotation.x = Math.PI / 3;
    scene.add(torusMesh);

    const torus2Geo = new THREE.TorusGeometry(14.5, 0.04, 12, 96);
    const torus2Mesh = new THREE.Mesh(torus2Geo, coreMat);
    torus2Mesh.position.copy(coreMesh.position);
    torus2Mesh.rotation.y = Math.PI / 4;
    scene.add(torus2Mesh);

    // 3. Dynamic Synapse / Warp Streak Lines
    const maxLines = 240;
    const linePositions = new Float32Array(maxLines * 6);
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(linePositions, 3)
    );
    const lineMaterial = new THREE.LineBasicMaterial({
      color: theme.primary,
      transparent: true,
      opacity: 0.2,
      blending: THREE.AdditiveBlending,
    });
    lineMatRef.current = lineMaterial;
    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lines);

    // 4. Interactive Click Shockwave Pulse Rings
    const shockwaves = [];
    const spawnShockwave = (clientX, clientY) => {
      const ndcX = (clientX / window.innerWidth) * 2 - 1;
      const ndcY = -(clientY / window.innerHeight) * 2 + 1;
      const ringGeo = new THREE.RingGeometry(0.4, 0.65, 36);
      const ringMat = new THREE.MeshBasicMaterial({
        color: theme.primary,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.65,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.set(ndcX * 22, ndcY * 14, 4);
      scene.add(ring);
      shockwaves.push({ mesh: ring, age: 0 });
    };

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollYTarget = window.scrollY;
    let scrollYSmooth = window.scrollY;

    const handleMouseMove = (e) => {
      mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.targetY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    const handleScroll = () => {
      scrollYTarget = window.scrollY;
    };
    const handleClick = (e) => {
      spawnShockwave(e.clientX, e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('click', handleClick, { passive: true });

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    let frameId;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const isWarp = warpRef.current;

      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;
      scrollYSmooth += (scrollYTarget - scrollYSmooth) * 0.06;

      const scrollFactor = Math.min(scrollYSmooth / 2800, 1);
      camera.position.x = mouse.x * 4.2;
      camera.position.y = mouse.y * 2.6 - scrollFactor * 3.5;
      camera.position.z = 36 - scrollFactor * 7.5;
      camera.lookAt(0, -scrollFactor * 2, 0);

      const spinMult = isWarp ? 3.8 : 1;
      coreMesh.rotation.y += 0.003 * spinMult;
      coreMesh.rotation.x += 0.0018 * spinMult;
      torusMesh.rotation.z -= 0.0038 * spinMult;
      torusMesh.rotation.y += 0.0016 * spinMult;
      torus2Mesh.rotation.x += 0.0024 * spinMult;
      torus2Mesh.rotation.z += 0.0015 * spinMult;

      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.age += 0.04;
        const scale = 1 + sw.age * 11;
        sw.mesh.scale.set(scale, scale, 1);
        sw.mesh.material.opacity = Math.max(0, 0.65 - sw.age * 0.65);
        if (sw.age >= 1) {
          scene.remove(sw.mesh);
          sw.mesh.geometry.dispose();
          sw.mesh.material.dispose();
          shockwaves.splice(i, 1);
        }
      }

      const posAttr = pGeometry.attributes.position;
      const arr = posAttr.array;

      if (isWarp) {
        lineMaterial.opacity = 0.42;
        for (let i = 0; i < particleCount; i++) {
          arr[i * 3 + 2] += velocities[i].vz * 11;
          if (arr[i * 3 + 2] > 35) {
            arr[i * 3] = (Math.random() - 0.5) * 70;
            arr[i * 3 + 1] = (Math.random() - 0.5) * 48;
            arr[i * 3 + 2] = -28;
          }
        }
        // Render hyperspace Z-streaks
        const streakCount = Math.min(particleCount, maxLines);
        for (let i = 0; i < streakCount; i++) {
          linePositions[i * 6] = arr[i * 3];
          linePositions[i * 6 + 1] = arr[i * 3 + 1];
          linePositions[i * 6 + 2] = arr[i * 3 + 2];
          linePositions[i * 6 + 3] = arr[i * 3];
          linePositions[i * 6 + 4] = arr[i * 3 + 1];
          linePositions[i * 6 + 5] = arr[i * 3 + 2] - 4.6;
        }
        lineGeometry.setDrawRange(0, streakCount * 2);
      } else {
        lineMaterial.opacity = 0.17;
        for (let i = 0; i < particleCount; i++) {
          arr[i * 3] += velocities[i].vx;
          arr[i * 3 + 1] += velocities[i].vy;
          arr[i * 3 + 2] += (velocities[i].vz - 0.06) * 0.35;

          if (Math.abs(arr[i * 3]) > 38) velocities[i].vx *= -1;
          if (Math.abs(arr[i * 3 + 1]) > 26) velocities[i].vy *= -1;
          if (Math.abs(arr[i * 3 + 2]) > 22) arr[i * 3 + 2] *= -0.95;
        }

        let lineIndex = 0;
        const thresholdSq = 72;
        const subset = Math.min(particleCount, 100);
        for (let i = 0; i < subset && lineIndex < maxLines; i++) {
          for (let j = i + 1; j < subset && lineIndex < maxLines; j++) {
            const dx = arr[i * 3] - arr[j * 3];
            const dy = arr[i * 3 + 1] - arr[j * 3 + 1];
            const dz = arr[i * 3 + 2] - arr[j * 3 + 2];
            const distSq = dx * dx + dy * dy + dz * dz;
            if (distSq < thresholdSq) {
              linePositions[lineIndex * 6] = arr[i * 3];
              linePositions[lineIndex * 6 + 1] = arr[i * 3 + 1];
              linePositions[lineIndex * 6 + 2] = arr[i * 3 + 2];
              linePositions[lineIndex * 6 + 3] = arr[j * 3];
              linePositions[lineIndex * 6 + 4] = arr[j * 3 + 1];
              linePositions[lineIndex * 6 + 5] = arr[j * 3 + 2];
              lineIndex++;
            }
          }
        }
        lineGeometry.setDrawRange(0, lineIndex * 2);
      }

      posAttr.needsUpdate = true;
      lineGeometry.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('click', handleClick);
      window.removeEventListener('resize', handleResize);
      shockwaves.forEach((sw) => {
        sw.mesh.geometry.dispose();
        sw.mesh.material.dispose();
      });
      pGeometry.dispose();
      pMaterial.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      torusGeo.dispose();
      torusMat.dispose();
      torus2Geo.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="webgl-bg-canvas" aria-hidden="true" />;
}

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function VenueScene() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x263b4a, 0.035);

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 3.2, 13);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    host.appendChild(renderer.domElement);

    const ivory = new THREE.MeshStandardMaterial({ color: 0xe8dcc8, roughness: 0.72 });
    const stone = new THREE.MeshStandardMaterial({ color: 0xb8aa94, roughness: 0.82 });
    const gold = new THREE.MeshStandardMaterial({
      color: 0xc6a66b,
      metalness: 0.72,
      roughness: 0.22,
    });

    const pavilion = new THREE.Group();
    scene.add(pavilion);

    const floor = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 7.8, 0.28, 64), stone);
    floor.position.y = -2.05;
    pavilion.add(floor);

    const backWall = new THREE.Mesh(new THREE.BoxGeometry(11.2, 5.2, 0.32), ivory);
    backWall.position.set(0, 0.55, -3.25);
    pavilion.add(backWall);

    [-5.05, -3.35, -1.65, 1.65, 3.35, 5.05].forEach((x) => {
      const column = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.23, 5.2, 20), ivory);
      column.position.set(x, 0.45, -2.55);
      pavilion.add(column);
      const capital = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.27, 0.18, 24), gold);
      capital.position.set(x, 3.02, -2.55);
      pavilion.add(capital);
    });

    const beam = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.22, 0.42), gold);
    beam.position.set(0, 3.18, -2.55);
    pavilion.add(beam);

    [-2.7, 0, 2.7].forEach((x) => {
      const arch = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.09, 12, 48, Math.PI), gold);
      arch.rotation.z = Math.PI;
      arch.position.set(x, 1.0, -2.93);
      pavilion.add(arch);
    });

    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.025, 10, 96), gold);
    ring.position.set(0, 1.15, -3.02);
    pavilion.add(ring);

    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(240 * 3);
    for (let i = 0; i < 240; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = Math.random() * 8 - 2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({ color: 0xd8bd83, size: 0.025, transparent: true, opacity: 0.55 }),
    );
    scene.add(particles);

    scene.add(new THREE.HemisphereLight(0xf7ead1, 0x263b4a, 1.8));
    const key = new THREE.DirectionalLight(0xfff1cf, 3.2);
    key.position.set(-4, 8, 8);
    scene.add(key);
    const rim = new THREE.PointLight(0xc6a66b, 18, 18);
    rim.position.set(5, 3, 2);
    scene.add(rim);

    let pointerX = 0;
    let pointerY = 0;
    const handlePointer = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    host.addEventListener('pointermove', handlePointer);

    const resize = () => {
      const width = host.clientWidth;
      const height = host.clientHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();

    let animationFrame = 0;
    const startedAt = performance.now();
    const animate = () => {
      const elapsed = (performance.now() - startedAt) / 1000;
      camera.position.x += (pointerX * 0.75 - camera.position.x) * 0.035;
      camera.position.y += (3.2 - pointerY * 0.38 - camera.position.y) * 0.035;
      camera.lookAt(0, 0.15, -1.5);
      pavilion.rotation.y = Math.sin(elapsed * 0.18) * 0.055;
      ring.rotation.z = elapsed * 0.09;
      particles.rotation.y = elapsed * 0.018;
      renderer.render(scene, camera);
      animationFrame = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationFrame);
      observer.disconnect();
      host.removeEventListener('pointermove', handlePointer);
      renderer.dispose();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          object.geometry?.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} className="absolute inset-0" aria-hidden="true" />;
}

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import { Suspense, useMemo, useRef } from 'react';
import * as THREE from 'three';

function EstateParticles() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const values = new Float32Array(90 * 3);
    for (let i = 0; i < 90; i++) {
      values[i * 3] = (Math.random() - 0.5) * 15;
      values[i * 3 + 1] = (Math.random() - 0.5) * 8;
      values[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }
    return values;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.018;
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.16) * 0.12;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#dcc38d"
        size={0.035}
        transparent
        opacity={0.72}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function EstatePlanes() {
  const texture = useTexture('/images/wedding-01.jfif');
  texture.colorSpace = THREE.SRGBColorSpace;

  return (
    <group position={[0, 0, -3.2]}>
      <mesh position={[0, 0, -1.2]} scale={[1.05, 1.05, 1]}>
        <planeGeometry args={[15, 8.5]} />
        <meshBasicMaterial
          map={texture}
          transparent
          opacity={0.13}
          depthWrite={false}
          color="#eadfc9"
        />
      </mesh>
      <mesh position={[-3.8, -1.2, 0.15]} rotation={[0, 0.08, 0]}>
        <planeGeometry args={[4.2, 2.6]} />
        <meshBasicMaterial color="#b99a64" transparent opacity={0.07} depthWrite={false} />
      </mesh>
      <mesh position={[4.1, 1.15, -0.1]} rotation={[0, -0.08, 0]}>
        <planeGeometry args={[3.8, 2.3]} />
        <meshBasicMaterial color="#f3ebdd" transparent opacity={0.055} depthWrite={false} />
      </mesh>
    </group>
  );
}

function CameraDrift() {
  const { camera, pointer } = useThree();

  useFrame(() => {
    camera.position.x += (pointer.x * 0.32 - camera.position.x) * 0.025;
    camera.position.y += (pointer.y * 0.18 - camera.position.y) * 0.025;
    camera.lookAt(0, 0, -1);
  });

  return null;
}

export default function HeroScene() {
  const reduceMotion = typeof window !== 'undefined'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarsePointer = typeof window !== 'undefined'
    && window.matchMedia('(pointer: coarse)').matches;

  if (reduceMotion || coarsePointer) return null;

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.2], fov: 46 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      style={{ pointerEvents: 'none' }}
    >
      <Suspense fallback={null}>
        <EstatePlanes />
        <EstateParticles />
        <CameraDrift />
      </Suspense>
    </Canvas>
  );
}

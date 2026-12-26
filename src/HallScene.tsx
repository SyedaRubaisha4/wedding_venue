import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

function Hall() {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, state.pointer.x * 0.08, 0.025);
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -state.pointer.y * 0.025, 0.025);
    }
  });
  const tablePositions = [[-3,-1.2],[0,-1.2],[3,-1.2],[-3,1],[0,1],[3,1]];
  return (
    <group ref={group} position={[0,-0.35,-1]}>
      <mesh rotation={[-Math.PI/2,0,0]} position={[0,-1.15,0]} receiveShadow>
        <planeGeometry args={[12,8]} /><meshStandardMaterial color="#ded6c8" roughness={0.28} metalness={0.12} />
      </mesh>
      {[-5,5].map(x => <mesh key={x} position={[x,1,0]}><boxGeometry args={[.18,4.5,7]} /><meshStandardMaterial color="#d8cdbb" /></mesh>)}
      <mesh position={[0,1,-3.45]}><boxGeometry args={[10,.18,0.18]} /><meshStandardMaterial color="#c6a66b" metalness={.5} roughness={.25} /></mesh>
      <mesh position={[0,-.05,-3.2]}><boxGeometry args={[5,2.1,.25]} /><meshStandardMaterial color="#efe6da" /></mesh>
      <mesh position={[0,.2,-3.02]}><boxGeometry args={[3.6,1.15,.12]} /><meshStandardMaterial color="#c9aa73" metalness={.45} roughness={.28} /></mesh>
      {tablePositions.map(([x,z],i) => <group key={i} position={[x,-.82,z]}>
        <mesh position={[0,.18,0]}><cylinderGeometry args={[.65,.72,.12,32]} /><meshStandardMaterial color="#f1ede5" /></mesh>
        {[-.8,.8].map(dx => <mesh key={dx} position={[dx,.55,0]}><cylinderGeometry args={[.06,.08,1,16]} /><meshStandardMaterial color="#9a8061" /></mesh>)}
      </group>)}
      {[-3.8,-1.9,0,1.9,3.8].map((x,i) => <group key={i} position={[x,2.7,-2.8]}>
        <mesh><cylinderGeometry args={[.7,.08,.12,32]} /><meshStandardMaterial color="#c6a66b" metalness={.8} roughness={.18} /></mesh>
        <pointLight intensity={3} distance={5} color="#ffd9a1" />
      </group>)}
      {[-4,4].map(x => <mesh key={x} position={[x,1,-2.5]}><torusGeometry args={[.5,.07,12,32]} /><meshStandardMaterial color="#c6a66b" metalness={.7} roughness={.22} /></mesh>)}
    </group>
  );
}

export default function HallScene() {
  if (typeof window !== 'undefined' && (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return null;
  return (
    <Canvas dpr={[1,1.5]} camera={{position:[0,.3,8],fov:42}} gl={{antialias:true,alpha:true,powerPreference:'high-performance'}}>
      <ambientLight intensity={1.3} color="#fff1dd" />
      <directionalLight position={[3,7,5]} intensity={2.4} color="#fff2dc" />
      <Float speed={0.7} rotationIntensity={0.08} floatIntensity={0.12}><Hall /></Float>
    </Canvas>
  );
}

'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Sphere, MeshDistortMaterial } from '@react-three/drei';
import { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';

function AvatarModel() {
  const meshRef = useRef<THREE.Group>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      // Respond to cursor
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, (mouse.x * Math.PI) / 6, 0.1);
      meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, (-mouse.y * Math.PI) / 6, 0.1);
    }
  });

  return (
    <group ref={meshRef} rotation={[0, -0.4, 0]}>
      {/* Head */}
      <mesh position={[0, 1.5, 0]}>
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshStandardMaterial color="#fbd38d" roughness={0.3} />
      </mesh>
      
      {/* Hair (Wavy Black) */}
      <mesh position={[0, 1.8, 0]}>
        <sphereGeometry args={[0.62, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#111" roughness={1} />
      </mesh>

      {/* Headphones (Neck) */}
      <mesh position={[0, 0.9, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.5, 0.1, 16, 100]} />
        <meshStandardMaterial color="#ef4444" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Sweatshirt */}
      <mesh position={[0, 0, 0]}>
        <capsuleGeometry args={[0.8, 1.5, 4, 16]} />
        <meshStandardMaterial color="#333" />
      </mesh>

      {/* Eyes */}
      <mesh position={[-0.2, 1.6, 0.5]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial color="#000" />
      </mesh>
      <mesh position={[0.2, 1.6, 0.5]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial color="#000" />
      </mesh>
    </group>
  );
}

export default function InteractiveAvatar() {
  return (
    <div className="w-full h-full cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={1.5} />
        <pointLight position={[10, 10, 10]} intensity={2} color="#ef4444" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#3b82f6" />
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          <AvatarModel />
        </Float>
        {/* Background glow blob */}
        <Sphere args={[2, 64, 64]} position={[2, 0, -5]}>
          <MeshDistortMaterial color="#ef4444" speed={3} distort={0.6} radius={1} />
        </Sphere>
      </Canvas>
    </div>
  );
}

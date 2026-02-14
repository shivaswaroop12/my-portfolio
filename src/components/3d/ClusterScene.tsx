import { Suspense, useRef, useCallback, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, Environment } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import NamespacePlatform from './NamespacePlatform';
import ParticleField from './ParticleField';
import type { K8sCluster, Namespace } from '@/utils/k8sMetaphor';

interface ClusterSceneProps {
  cluster: K8sCluster;
  activeNamespace: string | null;
  onNamespaceSelect: (ns: Namespace | null) => void;
  onPodSelect: (podId: string, nsId: string) => void;
}

function SceneContent({
  cluster,
  activeNamespace,
  onNamespaceSelect,
  onPodSelect,
}: ClusterSceneProps) {
  const controlsRef = useRef<any>(null);

  const navigateToNamespace = useCallback(
    (ns: Namespace) => {
      if (!controlsRef.current) return;
      const controls = controlsRef.current;

      gsap.to(controls.target, {
        x: ns.position.x,
        y: ns.position.y,
        z: ns.position.z,
        duration: 1.5,
        ease: 'power3.inOut',
      });

      const cam = controls.object as THREE.PerspectiveCamera;
      gsap.to(cam.position, {
        x: ns.position.x + 20,
        y: ns.position.y + 25,
        z: ns.position.z + 30,
        duration: 1.5,
        ease: 'power3.inOut',
      });

      onNamespaceSelect(ns);
    },
    [onNamespaceSelect]
  );

  return (
    <>
      {/* Camera Controls */}
      <OrbitControls
        ref={controlsRef}
        enablePan
        enableZoom
        enableRotate
        maxDistance={200}
        minDistance={15}
        maxPolarAngle={Math.PI / 2.1}
        autoRotate={!activeNamespace}
        autoRotateSpeed={0.3}
        dampingFactor={0.05}
        enableDamping
      />

      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <directionalLight position={[50, 50, 50]} intensity={0.8} color="#ffffff" />
      <directionalLight position={[-30, 20, -30]} intensity={0.3} color="#326CE5" />
      <pointLight position={[0, 30, 0]} intensity={0.6} color="#5A8FFF" distance={100} />

      {/* Environment */}
      <Stars radius={300} depth={100} count={3000} factor={4} saturation={0} fade speed={0.5} />
      <fog attach="fog" args={['#0A0E27', 80, 250]} />

      {/* Central cluster core */}
      <group position={[0, -3, 0]}>
        {/* Core glow */}
        <mesh>
          <sphereGeometry args={[3, 32, 32]} />
          <meshStandardMaterial
            color="#326CE5"
            emissive="#326CE5"
            emissiveIntensity={0.5}
            transparent
            opacity={0.15}
          />
        </mesh>

        {/* Rotating ring */}
        <mesh rotation={[Math.PI / 4, 0, 0]}>
          <torusGeometry args={[5, 0.08, 8, 64]} />
          <meshStandardMaterial
            color="#326CE5"
            emissive="#326CE5"
            emissiveIntensity={1}
            transparent
            opacity={0.4}
          />
        </mesh>

        <mesh rotation={[-Math.PI / 4, Math.PI / 3, 0]}>
          <torusGeometry args={[6, 0.06, 8, 64]} />
          <meshStandardMaterial
            color="#00D9C0"
            emissive="#00D9C0"
            emissiveIntensity={0.8}
            transparent
            opacity={0.3}
          />
        </mesh>
      </group>

      {/* Namespace Platforms */}
      {cluster.namespaces.map((ns) => (
        <NamespacePlatform
          key={ns.id}
          namespace={ns}
          isActive={activeNamespace === ns.id}
          onSelect={navigateToNamespace}
          onPodSelect={onPodSelect}
        />
      ))}

      {/* Particle Field */}
      <ParticleField count={400} spread={200} />

      {/* Ground grid */}
      <gridHelper
        args={[200, 40, '#1A4B9E', '#151B3D']}
        position={[0, -15, 0]}
      />
    </>
  );
}

export default function ClusterScene(props: ClusterSceneProps) {
  return (
    <Canvas
      camera={{
        position: [0, 50, 100],
        fov: 60,
        near: 0.1,
        far: 1000,
      }}
      style={{ background: '#0A0E27' }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: false }}
    >
      <Suspense fallback={null}>
        <SceneContent {...props} />
      </Suspense>
    </Canvas>
  );
}

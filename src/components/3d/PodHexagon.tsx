import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Html } from '@react-three/drei';
import * as THREE from 'three';
import type { Pod } from '@/utils/k8sMetaphor';
import { getStatusColor } from '@/utils/k8sMetaphor';

interface PodHexagonProps {
  pod: Pod;
  position: [number, number, number];
  namespaceColor: string;
  onClick: () => void;
}

export default function PodHexagon({
  pod,
  position,
  namespaceColor,
  onClick,
}: PodHexagonProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  const statusColor = getStatusColor(pod.status);

  useFrame((state) => {
    if (meshRef.current) {
      // Gentle rotation
      meshRef.current.rotation.y += 0.003;

      // Hover scale
      const targetScale = hovered ? 1.3 : 1;
      meshRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.1
      );
    }

    if (glowRef.current) {
      // Pulsing glow for running pods
      if (pod.status === 'Running') {
        const pulse = Math.sin(state.clock.elapsedTime * 2) * 0.3 + 0.7;
        (glowRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity = pulse;
      }
    }
  });

  return (
    <group position={position}>
      {/* Hexagonal pod */}
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        onPointerEnter={() => {
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerLeave={() => {
          setHovered(false);
          document.body.style.cursor = 'default';
        }}
      >
        <cylinderGeometry args={[1.2, 1.2, 2, 6]} />
        <meshStandardMaterial
          color={statusColor}
          transparent
          opacity={0.8}
          emissive={new THREE.Color(statusColor)}
          emissiveIntensity={0.4}
          metalness={0.3}
          roughness={0.7}
        />
      </mesh>

      {/* Glow ring */}
      <mesh ref={glowRef} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <torusGeometry args={[1.5, 0.05, 8, 6]} />
        <meshStandardMaterial
          color={statusColor}
          emissive={new THREE.Color(statusColor)}
          emissiveIntensity={0.6}
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Pod label */}
      <Text
        position={[0, 2.2, 0]}
        fontSize={0.45}
        color="white"
        anchorX="center"
        anchorY="middle"
        maxWidth={5}
        font={undefined}
        outlineWidth={0.02}
        outlineColor="#000000"
      >
        {pod.label}
      </Text>

      {/* Status indicator */}
      <mesh position={[0, -1.5, 0]}>
        <sphereGeometry args={[0.15, 8, 8]} />
        <meshStandardMaterial
          color={statusColor}
          emissive={new THREE.Color(statusColor)}
          emissiveIntensity={1}
        />
      </mesh>

      {/* Hover info tooltip */}
      {hovered && (
        <Html
          position={[0, 3.5, 0]}
          center
          style={{ pointerEvents: 'none' }}
        >
          <div
            className="px-4 py-3 rounded-xl text-center whitespace-nowrap"
            style={{
              background: 'rgba(10, 14, 39, 0.95)',
              border: `1px solid ${namespaceColor}40`,
              backdropFilter: 'blur(10px)',
              boxShadow: `0 0 20px ${namespaceColor}20`,
            }}
          >
            <p
              className="text-xs font-mono mb-1"
              style={{ color: statusColor }}
            >
              ● {pod.status}
            </p>
            <p className="text-sm font-semibold text-white max-w-[200px] whitespace-normal">
              {pod.label}
            </p>
            {pod.techStack && (
              <div className="flex gap-1 mt-2 justify-center flex-wrap max-w-[200px]">
                {pod.techStack.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="text-[10px] px-1.5 py-0.5 rounded"
                    style={{
                      background: `${namespaceColor}20`,
                      color: namespaceColor,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>
        </Html>
      )}
    </group>
  );
}

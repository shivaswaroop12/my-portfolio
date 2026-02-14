import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import type { Namespace } from '@/utils/k8sMetaphor';
import PodHexagon from './PodHexagon';

interface NamespacePlatformProps {
  namespace: Namespace;
  isActive: boolean;
  onSelect: (ns: Namespace) => void;
  onPodSelect: (podId: string, nsId: string) => void;
}

export default function NamespacePlatform({
  namespace,
  isActive,
  onSelect,
  onPodSelect,
}: NamespacePlatformProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const baseY = useRef(namespace.position.y);

  // Floating animation
  useFrame((state) => {
    if (groupRef.current) {
      const offset = Math.sin(state.clock.elapsedTime * 0.5 + namespace.position.x * 0.1) * 0.5;
      groupRef.current.position.y = baseY.current + offset;
    }
  });

  const color = new THREE.Color(namespace.color);
  const allPods = namespace.deployments?.flatMap((d) => d.pods) || [];
  const configItems = namespace.configMaps?.flatMap((cm) => cm.data) || [];
  const services = namespace.services || [];

  // Calculate pod positions in a circle around the platform
  const totalItems = allPods.length + configItems.length + services.length;
  const radius = Math.max(8, totalItems * 1.5);

  return (
    <group
      ref={groupRef}
      position={[namespace.position.x, namespace.position.y, namespace.position.z]}
    >
      {/* Platform base */}
      <group
        onClick={(e) => {
          e.stopPropagation();
          onSelect(namespace);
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
        {/* Main platform disc */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]}>
          <cylinderGeometry args={[radius + 2, radius + 3, 0.5, 32]} />
          <meshStandardMaterial
            color={color}
            transparent
            opacity={hovered || isActive ? 0.25 : 0.12}
            emissive={color}
            emissiveIntensity={hovered || isActive ? 0.3 : 0.1}
          />
        </mesh>

        {/* Outer ring glow */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.7, 0]}>
          <torusGeometry args={[radius + 2.5, 0.1, 8, 64]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={hovered || isActive ? 1.5 : 0.5}
            transparent
            opacity={0.8}
          />
        </mesh>

        {/* Namespace label */}
        <Text
          position={[0, 5, 0]}
          fontSize={1.8}
          color={namespace.color}
          anchorX="center"
          anchorY="middle"
          font={undefined}
          outlineWidth={0.05}
          outlineColor="#000000"
        >
          {namespace.displayName}
        </Text>

        {/* Namespace type label */}
        <Text
          position={[0, 3.5, 0]}
          fontSize={0.8}
          color="#94A3B8"
          anchorX="center"
          anchorY="middle"
          font={undefined}
        >
          {`namespace/${namespace.name}`}
        </Text>
      </group>

      {/* Pods */}
      {allPods.map((pod, index) => {
        const angle = (index / Math.max(totalItems, 1)) * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        return (
          <PodHexagon
            key={pod.id}
            pod={pod}
            position={[x, 0, z]}
            namespaceColor={namespace.color}
            onClick={() => onPodSelect(pod.id, namespace.id)}
          />
        );
      })}

      {/* ConfigMap items (for skills namespace) */}
      {configItems.map((item, index) => {
        const offsetIndex = allPods.length + index;
        const angle = (offsetIndex / Math.max(totalItems, 1)) * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        return (
          <group key={`config-${item}`} position={[x, 0, z]}>
            <RoundedBox args={[2, 1.5, 0.3]} radius={0.15} smoothness={4}>
              <meshStandardMaterial
                color={namespace.color}
                transparent
                opacity={0.6}
                emissive={new THREE.Color(namespace.color)}
                emissiveIntensity={0.3}
              />
            </RoundedBox>
            <Text
              position={[0, 0, 0.2]}
              fontSize={0.4}
              color="white"
              anchorX="center"
              anchorY="middle"
              maxWidth={1.8}
              font={undefined}
            >
              {item}
            </Text>
          </group>
        );
      })}

      {/* Services (for community namespace) */}
      {services.map((service, index) => {
        const offsetIndex = allPods.length + configItems.length + index;
        const angle = (offsetIndex / Math.max(totalItems, 1)) * Math.PI * 2;
        const x = Math.cos(angle) * (radius * 0.7);
        const z = Math.sin(angle) * (radius * 0.7);
        return (
          <group key={service.id} position={[x, 1, z]}>
            <mesh>
              <sphereGeometry args={[1, 16, 16]} />
              <meshStandardMaterial
                color={namespace.color}
                transparent
                opacity={0.4}
                emissive={new THREE.Color(namespace.color)}
                emissiveIntensity={0.5}
              />
            </mesh>
            <Text
              position={[0, 1.8, 0]}
              fontSize={0.5}
              color="white"
              anchorX="center"
              anchorY="middle"
              maxWidth={6}
              font={undefined}
            >
              {service.name}
            </Text>
            <Text
              position={[0, -1.5, 0]}
              fontSize={0.35}
              color="#94A3B8"
              anchorX="center"
              anchorY="middle"
              font={undefined}
            >
              {service.type}
            </Text>
          </group>
        );
      })}

      {/* Connection lines between pods */}
      {allPods.length > 1 && (
        <ConnectionLines
          count={allPods.length}
          radius={radius}
          totalItems={totalItems}
          color={namespace.color}
        />
      )}
    </group>
  );
}

function ConnectionLines({
  count,
  radius,
  totalItems,
  color,
}: {
  count: number;
  radius: number;
  totalItems: number;
  color: string;
}) {
  const lineRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (lineRef.current) {
      lineRef.current.children.forEach((child, i) => {
        const mat = (child as THREE.Line).material as THREE.LineBasicMaterial;
        mat.opacity = 0.1 + Math.sin(state.clock.elapsedTime * 2 + i) * 0.05;
      });
    }
  });

  const points: THREE.Vector3[][] = [];
  for (let i = 0; i < count; i++) {
    for (let j = i + 1; j < count; j++) {
      const angle1 = (i / totalItems) * Math.PI * 2;
      const angle2 = (j / totalItems) * Math.PI * 2;
      points.push([
        new THREE.Vector3(Math.cos(angle1) * radius, 0, Math.sin(angle1) * radius),
        new THREE.Vector3(Math.cos(angle2) * radius, 0, Math.sin(angle2) * radius),
      ]);
    }
  }

  return (
    <group ref={lineRef}>
      {points.map((pts, i) => (
        <line key={i}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={2}
              array={new Float32Array([
                pts[0].x, pts[0].y, pts[0].z,
                pts[1].x, pts[1].y, pts[1].z,
              ])}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color={color} transparent opacity={0.15} />
        </line>
      ))}
    </group>
  );
}

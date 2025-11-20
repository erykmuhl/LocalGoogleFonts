import { useRef, useState } from 'react';
import type { Mesh, Group } from 'three';
import { useFrame } from '@react-three/fiber';
import type { UserProgress } from '../../types/anatomy';

interface HumanAvatarProps {
  onRegionClick: (region: string) => void;
  onRegionHover: (region: string | null) => void;
  progress: UserProgress[];
}

const HumanAvatar = ({ onRegionClick, onRegionHover, progress }: HumanAvatarProps) => {
  const groupRef = useRef<Group>(null);
  const [rotation, setRotation] = useState(0);

  useFrame((_state, delta) => {
    if (groupRef.current) {
      // Slow rotation
      setRotation(r => r + delta * 0.2);
      groupRef.current.rotation.y = rotation;
    }
  });

  const getRegionColor = (region: string): string => {
    const moduleProgress = progress.find(p => p.moduleId.includes(region));
    if (!moduleProgress) return '#4a5568';

    switch (moduleProgress.status) {
      case 'mastered':
        return '#00ff88'; // Green
      case 'started':
        return '#ffeb3b'; // Yellow
      default:
        return '#4a5568'; // Gray
    }
  };

  const RegionMesh = ({
    position,
    scale,
    region,
    color
  }: {
    position: [number, number, number];
    scale: [number, number, number];
    region: string;
    color?: string;
  }) => {
    const meshRef = useRef<Mesh>(null);
    const [hovered, setHovered] = useState(false);

    return (
      <mesh
        ref={meshRef}
        position={position}
        scale={scale}
        onClick={() => onRegionClick(region)}
        onPointerOver={() => {
          setHovered(true);
          onRegionHover(region);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          onRegionHover(null);
          document.body.style.cursor = 'default';
        }}
      >
        <boxGeometry />
        <meshStandardMaterial
          color={color || (hovered ? '#00d4ff' : getRegionColor(region))}
          emissive={hovered ? '#00d4ff' : color || getRegionColor(region)}
          emissiveIntensity={hovered ? 0.5 : 0.2}
          roughness={0.3}
          metalness={0.7}
        />
      </mesh>
    );
  };

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Head */}
      <RegionMesh position={[0, 2.5, 0]} scale={[0.4, 0.5, 0.4]} region="head" />

      {/* Neck */}
      <mesh position={[0, 2.1, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.3, 16]} />
        <meshStandardMaterial color="#f5e6d3" roughness={0.5} />
      </mesh>

      {/* Torso */}
      <RegionMesh position={[0, 1.3, 0]} scale={[0.6, 0.9, 0.35]} region="torso" />

      {/* Spine (highlighted) */}
      <RegionMesh
        position={[0, 1.3, -0.18]}
        scale={[0.1, 0.9, 0.05]}
        region="spine"
        color="#b830ff"
      />

      {/* Pelvis */}
      <RegionMesh position={[0, 0.6, 0]} scale={[0.6, 0.3, 0.35]} region="pelvis" />

      {/* Left Arm */}
      <group position={[-0.4, 1.6, 0]}>
        <mesh position={[0, -0.3, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.6, 16]} />
          <meshStandardMaterial color="#ff4757" emissive="#ff4757" emissiveIntensity={0.2} />
        </mesh>
        <mesh position={[0, -0.8, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.5, 16]} />
          <meshStandardMaterial color="#ff4757" emissive="#ff4757" emissiveIntensity={0.2} />
        </mesh>
      </group>

      {/* Right Arm */}
      <group position={[0.4, 1.6, 0]}>
        <mesh position={[0, -0.3, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.6, 16]} />
          <meshStandardMaterial color="#ff4757" emissive="#ff4757" emissiveIntensity={0.2} />
        </mesh>
        <mesh position={[0, -0.8, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.5, 16]} />
          <meshStandardMaterial color="#ff4757" emissive="#ff4757" emissiveIntensity={0.2} />
        </mesh>
      </group>

      {/* Left Leg */}
      <RegionMesh position={[-0.2, 0.0, 0]} scale={[0.15, 0.7, 0.15]} region="limbs" />
      <RegionMesh position={[-0.2, -0.7, 0]} scale={[0.14, 0.6, 0.14]} region="limbs" />

      {/* Right Leg */}
      <RegionMesh position={[0.2, 0.0, 0]} scale={[0.15, 0.7, 0.15]} region="limbs" />
      <RegionMesh position={[0.2, -0.7, 0]} scale={[0.14, 0.6, 0.14]} region="limbs" />

      {/* Grid platform */}
      <mesh position={[0, -1.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2, 64]} />
        <meshStandardMaterial
          color="#121833"
          emissive="#00d4ff"
          emissiveIntensity={0.1}
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Glowing ring around avatar */}
      <mesh position={[0, 0.5, 0]} rotation={[Math.PI / 2, 0, rotation * 0.5]}>
        <torusGeometry args={[1.5, 0.02, 16, 100]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={0.8}
          transparent
          opacity={0.6}
        />
      </mesh>
    </group>
  );
};

export default HumanAvatar;

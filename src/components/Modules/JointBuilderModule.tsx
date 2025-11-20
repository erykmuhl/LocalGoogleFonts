import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import type { ModuleData, GameState } from '../../types/anatomy';
import './JointBuilderModule.css';

interface JointBuilderModuleProps {
  module: ModuleData;
  gameState: GameState;
  onCorrectAnswer: () => void;
  onWrongAnswer: () => void;
  isActive: boolean;
}

const jointParts = [
  { id: 'periost', name: 'Knochenhaut (Periost)', order: 1 },
  { id: 'bone', name: 'Knochen', order: 2 },
  { id: 'cartilage', name: 'Gelenkknorpel', order: 3 },
  { id: 'capsule', name: 'Gelenkkapsel', order: 4 },
  { id: 'synovia', name: 'Gelenkschmiere (Synovia)', order: 5 }
];

export default function JointBuilderModule({
  onCorrectAnswer,
  onWrongAnswer,
  isActive
}: JointBuilderModuleProps) {
  const [builtParts, setBuiltParts] = useState<string[]>([]);
  const [availableParts] = useState(jointParts.sort(() => Math.random() - 0.5));

  const handlePartSelect = (partId: string) => {
    const part = jointParts.find(p => p.id === partId);
    if (!part) return;

    const expectedOrder = builtParts.length + 1;

    if (part.order === expectedOrder) {
      setBuiltParts([...builtParts, partId]);
      onCorrectAnswer();

      if (navigator.vibrate) {
        navigator.vibrate(50);
      }
    } else {
      onWrongAnswer();
      if (navigator.vibrate) {
        navigator.vibrate([100, 50, 100]);
      }
      // Reset
      setTimeout(() => {
        setBuiltParts([]);
      }, 1000);
    }
  };

  if (!isActive) return null;

  return (
    <div className="joint-builder-module">
      <div className="builder-instructions">
        <h2>Gelenk-Baukasten</h2>
        <p>Baue ein Gelenk in der richtigen Reihenfolge zusammen!</p>
        <div className="build-progress">
          {builtParts.length} / {jointParts.length} Teile
        </div>
      </div>

      <div className="builder-canvas">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <OrbitControls enablePan={false} />

          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 5]} intensity={1} />

          <group>
            {/* Built Joint */}
            {builtParts.includes('bone') && (
              <mesh position={[0, 0, 0]}>
                <sphereGeometry args={[0.5, 32, 32]} />
                <meshStandardMaterial color="#f5e6d3" />
              </mesh>
            )}

            {builtParts.includes('cartilage') && (
              <mesh position={[0, 0, 0]} scale={1.05}>
                <sphereGeometry args={[0.5, 32, 32]} />
                <meshStandardMaterial
                  color="#8ecae6"
                  transparent
                  opacity={0.5}
                />
              </mesh>
            )}

            {builtParts.includes('capsule') && (
              <mesh position={[0, 0, 0]} scale={1.15}>
                <sphereGeometry args={[0.5, 32, 32]} />
                <meshStandardMaterial
                  color="#a8dadc"
                  transparent
                  opacity={0.4}
                  wireframe
                />
              </mesh>
            )}

            {builtParts.includes('synovia') && builtParts.includes('capsule') && (
              <mesh position={[0, 0, 0]} scale={1.1}>
                <sphereGeometry args={[0.5, 32, 32]} />
                <meshStandardMaterial
                  color="#00d4ff"
                  emissive="#00d4ff"
                  emissiveIntensity={0.3}
                  transparent
                  opacity={0.2}
                />
              </mesh>
            )}
          </group>
        </Canvas>
      </div>

      <div className="part-selector">
        {availableParts.map(part => (
          <button
            key={part.id}
            className={`part-button ${builtParts.includes(part.id) ? 'used' : ''}`}
            onClick={() => handlePartSelect(part.id)}
            disabled={builtParts.includes(part.id)}
          >
            {part.name}
          </button>
        ))}
      </div>
    </div>
  );
}

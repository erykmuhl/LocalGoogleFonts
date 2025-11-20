import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import type { ModuleData, GameState } from '../../types/anatomy';
import './PelvisSkullModule.css';

interface PelvisSkullModuleProps {
  module: ModuleData;
  gameState: GameState;
  onCorrectAnswer: () => void;
  onWrongAnswer: () => void;
  isActive: boolean;
}

export default function PelvisSkullModule({
  module,
  onCorrectAnswer,
  onWrongAnswer,
  isActive
}: PelvisSkullModuleProps) {
  const [currentTermIndex, setCurrentTermIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  const currentTerm = module.terms[currentTermIndex];
  const options = module.terms.slice(0, 4);

  const handleOptionSelect = (termId: string) => {
    if (termId === currentTerm.id) {
      onCorrectAnswer();
      setSelectedOptions([...selectedOptions, termId]);

      if (currentTermIndex < module.terms.length - 1) {
        setTimeout(() => {
          setCurrentTermIndex(currentTermIndex + 1);
        }, 500);
      }
    } else {
      onWrongAnswer();
    }
  };

  if (!isActive) return null;

  return (
    <div className="pelvis-skull-module">
      <div className="module-header">
        <h2>Becken & Schädel</h2>
        <p>Identifiziere die Knochen</p>
      </div>

      <div className="pelvis-canvas">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <OrbitControls />

          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 5]} intensity={1} />

          {/* Simple Pelvis Model */}
          <group>
            <mesh position={[0, 0, 0]}>
              <torusGeometry args={[1, 0.2, 16, 32]} />
              <meshStandardMaterial color="#f5e6d3" />
            </mesh>
            <mesh position={[-0.6, -0.5, 0]}>
              <boxGeometry args={[0.4, 0.6, 0.2]} />
              <meshStandardMaterial color="#f5e6d3" />
            </mesh>
            <mesh position={[0.6, -0.5, 0]}>
              <boxGeometry args={[0.4, 0.6, 0.2]} />
              <meshStandardMaterial color="#f5e6d3" />
            </mesh>
          </group>
        </Canvas>
      </div>

      <div className="options-grid">
        {options.map(term => (
          <button
            key={term.id}
            className={`option-button ${selectedOptions.includes(term.id) ? 'selected' : ''}`}
            onClick={() => handleOptionSelect(term.id)}
            disabled={selectedOptions.includes(term.id)}
          >
            <div className="option-german">{term.german}</div>
            <div className="option-latin">{term.latin}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

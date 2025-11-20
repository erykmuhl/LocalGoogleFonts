import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import type { ModuleData, GameState } from '../../types/anatomy';
import './MuscleModule.css';

interface MuscleModuleProps {
  module: ModuleData;
  gameState: GameState;
  onCorrectAnswer: () => void;
  onWrongAnswer: () => void;
  isActive: boolean;
}

const muscleColors = [
  '#ff4757', '#ff6348', '#ff7675', '#fd79a8',
  '#e17055', '#d63031', '#c23616', '#a4243d'
];

export default function MuscleModule({
  module,
  onCorrectAnswer,
  onWrongAnswer,
  isActive
}: MuscleModuleProps) {
  const [currentTermIndex, setCurrentTermIndex] = useState(0);
  const [coloredMuscles, setColoredMuscles] = useState<Map<string, string>>(new Map());
  const [selectedColor, setSelectedColor] = useState<string>(muscleColors[0]);

  const currentTerm = module.terms[currentTermIndex];

  const handleMuscleClick = (muscleId: string) => {
    if (muscleId === currentTerm.id && !coloredMuscles.has(muscleId)) {
      const newColored = new Map(coloredMuscles);
      newColored.set(muscleId, selectedColor);
      setColoredMuscles(newColored);
      onCorrectAnswer();

      if (currentTermIndex < module.terms.length - 1) {
        setTimeout(() => {
          setCurrentTermIndex(currentTermIndex + 1);
          setSelectedColor(muscleColors[(currentTermIndex + 1) % muscleColors.length]);
        }, 500);
      }
    } else if (muscleId !== currentTerm.id) {
      onWrongAnswer();
    }
  };

  if (!isActive) return null;

  return (
    <div className="muscle-module">
      <div className="muscle-header">
        <h2>Muskulatur</h2>
        <p>Färbe den richtigen Muskel ein:</p>
        <div className="current-muscle-display">
          <span className="muscle-name">{currentTerm.german}</span>
          <span className="muscle-latin">({currentTerm.latin})</span>
        </div>
      </div>

      <div className="muscle-canvas">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 1, 4]} />
          <OrbitControls enablePan={false} />

          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 5]} intensity={1} />

          {/* Simple Human Body Model */}
          <MuscleBodyModel
            coloredMuscles={coloredMuscles}
            onMuscleClick={handleMuscleClick}
            currentMuscleId={currentTerm.id}
          />
        </Canvas>
      </div>

      <div className="color-palette">
        <div className="selected-color" style={{ background: selectedColor }}>
          Aktuelle Farbe
        </div>
      </div>
    </div>
  );
}

function MuscleBodyModel({
  coloredMuscles,
  onMuscleClick,
  currentMuscleId
}: {
  coloredMuscles: Map<string, string>;
  onMuscleClick: (id: string) => void;
  currentMuscleId: string;
}) {
  const getMuscleColor = (muscleId: string): string => {
    return coloredMuscles.get(muscleId) || '#666666';
  };

  return (
    <group>
      {/* Head */}
      <mesh position={[0, 2.5, 0]} onClick={() => onMuscleClick('m1')}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshStandardMaterial
          color={getMuscleColor('m1')}
          emissive={currentMuscleId === 'm1' ? '#00d4ff' : '#000000'}
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Torso muscles */}
      <mesh position={[0, 1.3, 0.2]} onClick={() => onMuscleClick('m3')}>
        <boxGeometry args={[0.6, 0.9, 0.2]} />
        <meshStandardMaterial
          color={getMuscleColor('m3')}
          emissive={currentMuscleId === 'm3' ? '#00d4ff' : '#000000'}
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Arms */}
      <mesh position={[-0.5, 1.3, 0]} onClick={() => onMuscleClick('m4')}>
        <cylinderGeometry args={[0.08, 0.08, 0.8, 16]} />
        <meshStandardMaterial
          color={getMuscleColor('m4')}
          emissive={currentMuscleId === 'm4' ? '#00d4ff' : '#000000'}
          emissiveIntensity={0.3}
        />
      </mesh>

      <mesh position={[0.5, 1.3, 0]} onClick={() => onMuscleClick('m4')}>
        <cylinderGeometry args={[0.08, 0.08, 0.8, 16]} />
        <meshStandardMaterial
          color={getMuscleColor('m4')}
          emissive={currentMuscleId === 'm4' ? '#00d4ff' : '#000000'}
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Legs */}
      <mesh position={[-0.2, 0.2, 0]} onClick={() => onMuscleClick('m9')}>
        <cylinderGeometry args={[0.12, 0.12, 1.2, 16]} />
        <meshStandardMaterial
          color={getMuscleColor('m9')}
          emissive={currentMuscleId === 'm9' ? '#00d4ff' : '#000000'}
          emissiveIntensity={0.3}
        />
      </mesh>

      <mesh position={[0.2, 0.2, 0]} onClick={() => onMuscleClick('m9')}>
        <cylinderGeometry args={[0.12, 0.12, 1.2, 16]} />
        <meshStandardMaterial
          color={getMuscleColor('m9')}
          emissive={currentMuscleId === 'm9' ? '#00d4ff' : '#000000'}
          emissiveIntensity={0.3}
        />
      </mesh>
    </group>
  );
}

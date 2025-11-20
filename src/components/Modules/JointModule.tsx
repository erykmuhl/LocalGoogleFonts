import { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Text } from '@react-three/drei';
import type { ModuleData, GameState, AnatomicalTerm } from '../../types/anatomy';
import './JointModule.css';

interface JointModuleProps {
  module: ModuleData;
  gameState: GameState;
  onCorrectAnswer: () => void;
  onWrongAnswer: () => void;
  isActive: boolean;
}

export default function JointModule({
  module,
  gameState,
  onCorrectAnswer,
  onWrongAnswer,
  isActive
}: JointModuleProps) {
  const [currentTermIndex, setCurrentTermIndex] = useState(0);
  const [availableTerms, setAvailableTerms] = useState<AnatomicalTerm[]>([]);
  const [draggedTerm, setDraggedTerm] = useState<AnatomicalTerm | null>(null);
  const [labelPositions, setLabelPositions] = useState<{ [key: string]: { x: number; y: number } }>({});
  const [filledLabels, setFilledLabels] = useState<Set<string>>(new Set());
  const [feedbackAnimation, setFeedbackAnimation] = useState<'correct' | 'wrong' | null>(null);

  const currentTerm = module.terms[currentTermIndex];

  useEffect(() => {
    if (isActive) {
      // Shuffle terms for speed-drag mode
      const shuffled = [...module.terms].sort(() => Math.random() - 0.5);
      setAvailableTerms(shuffled.slice(0, 4)); // Show 4 options at a time

      // Initialize label positions
      const positions: { [key: string]: { x: number; y: number } } = {};
      module.terms.forEach((term, index) => {
        const angle = (index / module.terms.length) * Math.PI * 2;
        const radius = 200;
        positions[term.id] = {
          x: Math.cos(angle) * radius + 400,
          y: Math.sin(angle) * radius + 300
        };
      });
      setLabelPositions(positions);
    }
  }, [isActive, module.terms]);

  const handleDragStart = (term: AnatomicalTerm) => {
    setDraggedTerm(term);
  };

  const handleDrop = (targetTermId: string) => {
    if (!draggedTerm) return;

    if (draggedTerm.id === targetTermId) {
      // Correct answer
      setFilledLabels(prev => new Set(prev).add(targetTermId));
      setFeedbackAnimation('correct');
      onCorrectAnswer();

      // Move to next term
      setTimeout(() => {
        setFeedbackAnimation(null);
        if (currentTermIndex < module.terms.length - 1) {
          setCurrentTermIndex(currentTermIndex + 1);
          // Refresh available terms
          const shuffled = [...module.terms].sort(() => Math.random() - 0.5);
          setAvailableTerms(shuffled.slice(0, 4));
        }
      }, 500);
    } else {
      // Wrong answer
      setFeedbackAnimation('wrong');
      onWrongAnswer();

      setTimeout(() => {
        setFeedbackAnimation(null);
      }, 500);
    }

    setDraggedTerm(null);
  };

  const handleTypeMode = (input: string) => {
    if (gameState.mode !== 'type-to-kill') return;

    const matches = module.terms.filter(term =>
      term.german.toLowerCase().startsWith(input.toLowerCase()) ||
      term.latin.toLowerCase().startsWith(input.toLowerCase())
    );

    if (matches.length === 1 && matches[0].id === currentTerm.id) {
      handleDrop(currentTerm.id);
    }
  };

  if (!isActive) return null;

  return (
    <div className={`joint-module ${feedbackAnimation ? `feedback-${feedbackAnimation}` : ''}`}>
      <div className="canvas-section">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <OrbitControls
            enablePan={false}
            minDistance={3}
            maxDistance={8}
          />

          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 5]} intensity={1} />
          <spotLight position={[-5, 5, 0]} intensity={0.5} angle={0.3} />

          {/* Joint 3D Model */}
          <JointModel
            currentTerm={currentTerm}
            filledLabels={filledLabels}
            onLabelClick={handleDrop}
          />
        </Canvas>

        {/* Floating Labels */}
        {Object.entries(labelPositions).map(([termId, pos]) => {
          const term = module.terms.find(t => t.id === termId);
          if (!term) return null;

          const isFilled = filledLabels.has(termId);
          const isCurrent = termId === currentTerm.id;

          return (
            <div
              key={termId}
              className={`floating-label ${isFilled ? 'filled' : ''} ${isCurrent ? 'current' : ''}`}
              style={{
                left: `${pos.x}px`,
                top: `${pos.y}px`
              }}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(termId)}
            >
              {isFilled ? term.german : '???'}
              {isCurrent && !isFilled && (
                <div className="label-indicator">
                  <span className="pulse"></span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Drag Options */}
      {gameState.mode === 'speed-drag' && (
        <div className="drag-options">
          <h3>Ziehe den richtigen Begriff:</h3>
          <div className="term-options">
            {availableTerms.map(term => (
              <div
                key={term.id}
                className={`term-card ${draggedTerm?.id === term.id ? 'dragging' : ''}`}
                draggable
                onDragStart={() => handleDragStart(term)}
              >
                <div className="term-german">{term.german}</div>
                <div className="term-latin">{term.latin}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Type Mode */}
      {gameState.mode === 'type-to-kill' && (
        <div className="type-mode">
          <h3>Tippe den Begriff:</h3>
          <input
            type="text"
            className="type-input"
            placeholder="Beginne zu tippen..."
            onChange={(e) => handleTypeMode(e.target.value)}
            autoFocus
          />
          <div className="type-hint">
            <span className="hint-label">Gesucht:</span>
            <span className="hint-text">{currentTerm.german} / {currentTerm.latin}</span>
          </div>
        </div>
      )}
    </div>
  );
}

// 3D Joint Model Component
function JointModel({
  currentTerm,
  filledLabels,
  onLabelClick
}: {
  currentTerm: AnatomicalTerm;
  filledLabels: Set<string>;
  onLabelClick: (termId: string) => void;
}) {
  return (
    <group>
      {/* Bone 1 (Upper) */}
      <mesh position={[0, 1, 0]}>
        <cylinderGeometry args={[0.3, 0.35, 2, 32]} />
        <meshStandardMaterial
          color="#f5e6d3"
          roughness={0.6}
          metalness={0.2}
        />
      </mesh>

      {/* Joint Capsule */}
      <mesh position={[0, 0, 0]} scale={[1, 0.8, 1]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial
          color="#a8dadc"
          transparent
          opacity={0.6}
          roughness={0.3}
        />
      </mesh>

      {/* Joint Head */}
      <mesh position={[0, 0.3, 0]}>
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshStandardMaterial
          color="#f5e6d3"
          roughness={0.5}
          metalness={0.1}
        />
      </mesh>

      {/* Cartilage */}
      <mesh position={[0, 0, 0]} scale={[1.05, 1.05, 1.05]}>
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshStandardMaterial
          color="#8ecae6"
          transparent
          opacity={0.4}
          roughness={0.2}
        />
      </mesh>

      {/* Bone 2 (Lower) */}
      <mesh position={[0, -1, 0]}>
        <cylinderGeometry args={[0.35, 0.3, 2, 32]} />
        <meshStandardMaterial
          color="#f5e6d3"
          roughness={0.6}
          metalness={0.2}
        />
      </mesh>

      {/* Synovial Fluid (glowing) */}
      <mesh position={[0, 0, 0]} scale={[0.9, 0.7, 0.9]}>
        <sphereGeometry args={[0.45, 32, 32]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={0.3}
          transparent
          opacity={0.2}
          roughness={0.1}
        />
      </mesh>

      {/* 3D Labels */}
      {currentTerm && !filledLabels.has(currentTerm.id) && (
        <Text
          position={[1.5, 0, 0]}
          fontSize={0.2}
          color="#00d4ff"
          anchorX="left"
          onClick={() => onLabelClick(currentTerm.id)}
        >
          Click here ▶
        </Text>
      )}
    </group>
  );
}

import { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Text } from '@react-three/drei';
import type { ModuleData, GameState, Vertebra } from '../../types/anatomy';
import './SpineModule.css';

interface SpineModuleProps {
  module: ModuleData;
  gameState: GameState;
  onCorrectAnswer: () => void;
  onWrongAnswer: () => void;
  isActive: boolean;
}

const vertebraeData: Vertebra[] = [
  { id: 'c1', section: 'HWS', number: 1, parts: [] },
  { id: 'c2', section: 'HWS', number: 2, parts: [] },
  { id: 'c3', section: 'HWS', number: 3, parts: [] },
  { id: 'c4', section: 'HWS', number: 4, parts: [] },
  { id: 'c5', section: 'HWS', number: 5, parts: [] },
  { id: 'c6', section: 'HWS', number: 6, parts: [] },
  { id: 'c7', section: 'HWS', number: 7, parts: [] },
  { id: 'th1', section: 'BWS', number: 1, parts: [] },
  { id: 'th2', section: 'BWS', number: 2, parts: [] },
  { id: 'th3', section: 'BWS', number: 3, parts: [] },
  { id: 'th4', section: 'BWS', number: 4, parts: [] },
  { id: 'th5', section: 'BWS', number: 5, parts: [] },
  { id: 'th6', section: 'BWS', number: 6, parts: [] },
  { id: 'th7', section: 'BWS', number: 7, parts: [] },
  { id: 'th8', section: 'BWS', number: 8, parts: [] },
  { id: 'th9', section: 'BWS', number: 9, parts: [] },
  { id: 'th10', section: 'BWS', number: 10, parts: [] },
  { id: 'th11', section: 'BWS', number: 11, parts: [] },
  { id: 'th12', section: 'BWS', number: 12, parts: [] },
  { id: 'l1', section: 'LWS', number: 1, parts: [] },
  { id: 'l2', section: 'LWS', number: 2, parts: [] },
  { id: 'l3', section: 'LWS', number: 3, parts: [] },
  { id: 'l4', section: 'LWS', number: 4, parts: [] },
  { id: 'l5', section: 'LWS', number: 5, parts: [] },
];

export default function SpineModule({
  onCorrectAnswer,
  onWrongAnswer,
  isActive
}: SpineModuleProps) {
  const [clickedVertebrae, setClickedVertebrae] = useState<Set<string>>(new Set());
  const [currentSection, setCurrentSection] = useState<'HWS' | 'BWS' | 'LWS'>('HWS');
  const [sectionCounts, setSectionCounts] = useState({ HWS: 0, BWS: 0, LWS: 0 });
  const [gameMode, setGameMode] = useState<'count' | 'identify'>('count');
  const [feedbackMessage, setFeedbackMessage] = useState<string>('');

  const expectedCounts = { HWS: 7, BWS: 12, LWS: 5 };

  useEffect(() => {
    if (isActive) {
      setClickedVertebrae(new Set());
      setSectionCounts({ HWS: 0, BWS: 0, LWS: 0 });
      setCurrentSection('HWS');
      setFeedbackMessage('');
    }
  }, [isActive]);

  const handleVertebraClick = (vertebra: Vertebra) => {
    if (gameMode === 'count') {
      if (vertebra.section === currentSection && !clickedVertebrae.has(vertebra.id)) {
        const newClicked = new Set(clickedVertebrae);
        newClicked.add(vertebra.id);
        setClickedVertebrae(newClicked);

        const newCount = sectionCounts[currentSection] + 1;
        setSectionCounts({ ...sectionCounts, [currentSection]: newCount });

        if (newCount === expectedCounts[currentSection]) {
          // Section complete!
          onCorrectAnswer();
          setFeedbackMessage(`✓ Richtig! ${currentSection} hat ${newCount} Wirbel!`);

          setTimeout(() => {
            if (currentSection === 'HWS') {
              setCurrentSection('BWS');
              setFeedbackMessage('Jetzt die Brustwirbel zählen!');
            } else if (currentSection === 'BWS') {
              setCurrentSection('LWS');
              setFeedbackMessage('Jetzt die Lendenwirbel zählen!');
            } else {
              setFeedbackMessage('🎉 Alle Abschnitte richtig gezählt!');
              setGameMode('identify');
            }
          }, 1500);
        } else if (newCount > expectedCounts[currentSection]) {
          // Too many clicks!
          onWrongAnswer();
          setFeedbackMessage(`✗ Zu viele! ${currentSection} hat nur ${expectedCounts[currentSection]} Wirbel.`);
        }
      }
    }
  };

  if (!isActive) return null;

  return (
    <div className="spine-module">
      <div className="spine-instructions">
        <h2>Wirbelsäulen-Runner</h2>
        {gameMode === 'count' ? (
          <>
            <p className="instruction-text">
              Klicke auf die Wirbel der <span className="highlight">{currentSection}</span>
            </p>
            <div className="section-progress">
              <div className="progress-info">
                <span className="section-label">{currentSection}</span>
                <span className="count-display">
                  {sectionCounts[currentSection]} / {expectedCounts[currentSection]}
                </span>
              </div>
              <div className="progress-bar-container">
                <div
                  className="progress-bar-fill"
                  style={{
                    width: `${(sectionCounts[currentSection] / expectedCounts[currentSection]) * 100}%`
                  }}
                />
              </div>
            </div>
          </>
        ) : (
          <p className="instruction-text">
            Identifiziere die Teile der Wirbel
          </p>
        )}
        {feedbackMessage && (
          <div className={`feedback-banner ${feedbackMessage.includes('✓') ? 'success' : feedbackMessage.includes('✗') ? 'error' : 'info'}`}>
            {feedbackMessage}
          </div>
        )}
      </div>

      <div className="spine-canvas">
        <Canvas>
          <PerspectiveCamera makeDefault position={[3, 0, 5]} />
          <OrbitControls
            enablePan={false}
            minDistance={4}
            maxDistance={8}
            enableRotate={gameMode === 'identify'}
          />

          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 5]} intensity={1} />
          <pointLight position={[-3, 0, 0]} intensity={0.5} color="#00d4ff" />

          <SpineModel
            vertebrae={vertebraeData}
            clickedVertebrae={clickedVertebrae}
            currentSection={currentSection}
            onVertebraClick={handleVertebraClick}
          />
        </Canvas>
      </div>

      <div className="spine-legend">
        <div className="legend-item">
          <div className="legend-color" style={{ background: '#00d4ff' }}></div>
          <span>HWS (7 Wirbel)</span>
        </div>
        <div className="legend-item">
          <div className="legend-color" style={{ background: '#b830ff' }}></div>
          <span>BWS (12 Wirbel)</span>
        </div>
        <div className="legend-item">
          <div className="legend-color" style={{ background: '#ff006e' }}></div>
          <span>LWS (5 Wirbel)</span>
        </div>
      </div>
    </div>
  );
}

// 3D Spine Model
function SpineModel({
  vertebrae,
  clickedVertebrae,
  currentSection,
  onVertebraClick
}: {
  vertebrae: Vertebra[];
  clickedVertebrae: Set<string>;
  currentSection: string;
  onVertebraClick: (vertebra: Vertebra) => void;
}) {
  const getSectionColor = (section: string): string => {
    switch (section) {
      case 'HWS': return '#00d4ff';
      case 'BWS': return '#b830ff';
      case 'LWS': return '#ff006e';
      default: return '#f5e6d3';
    }
  };

  const getVertebraPosition = (index: number): [number, number, number] => {
    // Cervical (HWS) - 0 to 6
    if (index < 7) {
      return [Math.sin(index * 0.1) * 0.3, 3 - index * 0.25, 0];
    }
    // Thoracic (BWS) - 7 to 18
    if (index < 19) {
      const localIndex = index - 7;
      return [-Math.sin(localIndex * 0.15) * 0.5, 1.25 - localIndex * 0.2, 0];
    }
    // Lumbar (LWS) - 19 to 23
    const localIndex = index - 19;
    return [Math.sin(localIndex * 0.2) * 0.4, -1 - localIndex * 0.25, 0];
  };

  return (
    <group>
      {vertebrae.map((vertebra, index) => {
        const position = getVertebraPosition(index);
        const isClicked = clickedVertebrae.has(vertebra.id);
        const isCurrent = vertebra.section === currentSection;
        const color = getSectionColor(vertebra.section);

        return (
          <group key={vertebra.id} position={position}>
            {/* Vertebral Body */}
            <mesh
              onClick={() => onVertebraClick(vertebra)}
              onPointerOver={() => {
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={() => {
                document.body.style.cursor = 'default';
              }}
            >
              <cylinderGeometry args={[0.15, 0.18, 0.2, 16]} />
              <meshStandardMaterial
                color={isClicked ? '#00ff88' : color}
                emissive={isClicked || isCurrent ? color : '#000000'}
                emissiveIntensity={isClicked ? 0.8 : isCurrent ? 0.4 : 0}
                roughness={0.4}
                metalness={0.3}
              />
            </mesh>

            {/* Spinous Process */}
            <mesh position={[0, 0, -0.15]}>
              <boxGeometry args={[0.05, 0.15, 0.1]} />
              <meshStandardMaterial
                color={isClicked ? '#00ff88' : color}
                roughness={0.5}
              />
            </mesh>

            {/* Transverse Processes */}
            <mesh position={[-0.15, 0, 0]}>
              <boxGeometry args={[0.1, 0.05, 0.05]} />
              <meshStandardMaterial
                color={isClicked ? '#00ff88' : color}
                roughness={0.5}
              />
            </mesh>
            <mesh position={[0.15, 0, 0]}>
              <boxGeometry args={[0.1, 0.05, 0.05]} />
              <meshStandardMaterial
                color={isClicked ? '#00ff88' : color}
                roughness={0.5}
              />
            </mesh>

            {/* Intervertebral Disc */}
            {index < vertebrae.length - 1 && (
              <mesh position={[0, -0.15, 0]}>
                <cylinderGeometry args={[0.16, 0.16, 0.1, 16]} />
                <meshStandardMaterial
                  color="#8ecae6"
                  transparent
                  opacity={0.6}
                  roughness={0.3}
                />
              </mesh>
            )}

            {/* Label */}
            {isCurrent && !isClicked && (
              <Text
                position={[0.4, 0, 0]}
                fontSize={0.1}
                color={color}
                anchorX="left"
              >
                {vertebra.section}{vertebra.number}
              </Text>
            )}
          </group>
        );
      })}

      {/* Sacrum */}
      <mesh position={[0, -2.5, 0]}>
        <boxGeometry args={[0.4, 0.6, 0.2]} />
        <meshStandardMaterial
          color="#ffeb3b"
          roughness={0.5}
        />
      </mesh>
    </group>
  );
}

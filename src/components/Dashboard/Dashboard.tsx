import { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { modules } from '../../data/modules';
import type { UserProgress } from '../../types/anatomy';
import { progressTracker } from '../../utils/progressTracker';
import HumanAvatar from './HumanAvatar';
import './Dashboard.css';

interface DashboardProps {
  onModuleSelect: (moduleId: string) => void;
}

export default function Dashboard({ onModuleSelect }: DashboardProps) {
  const [progress, setProgress] = useState<UserProgress[]>([]);
  const [overallProgress, setOverallProgress] = useState(0);
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);

  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = async () => {
    const allProgress = await progressTracker.getAllProgress();
    setProgress(allProgress);

    const overall = await progressTracker.getOverallProgress();
    setOverallProgress(overall);
  };

  const getModuleProgress = (moduleId: string): UserProgress | undefined => {
    return progress.find(p => p.moduleId === moduleId);
  };

  const getProgressColor = (status: string): string => {
    switch (status) {
      case 'mastered':
        return 'var(--neon-green)';
      case 'started':
        return 'var(--neon-yellow)';
      default:
        return 'var(--text-secondary)';
    }
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1 className="glow-blue">AnatoRush</h1>
        <p className="subtitle">Pflege Edition</p>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${overallProgress}%` }} />
          <span className="progress-text">{overallProgress}% Gemeistert</span>
        </div>
      </header>

      <div className="dashboard-content">
        <div className="canvas-container">
          <Canvas>
            <PerspectiveCamera makeDefault position={[0, 1, 5]} />
            <OrbitControls
              enablePan={false}
              minDistance={3}
              maxDistance={7}
              maxPolarAngle={Math.PI / 2}
              target={[0, 1, 0]}
            />

            <ambientLight intensity={0.5} />
            <directionalLight position={[5, 5, 5]} intensity={1} />
            <spotLight position={[-5, 5, 0]} intensity={0.5} angle={0.3} />

            <HumanAvatar
              onRegionClick={(region) => {
                const module = modules.find(m => m.bodyRegion === region);
                if (module) {
                  onModuleSelect(module.id);
                }
              }}
              onRegionHover={setHoveredRegion}
              progress={progress}
            />
          </Canvas>

          {hoveredRegion && (
            <div className="tooltip">
              <p>{hoveredRegion}</p>
              <span>Klicke zum Starten</span>
            </div>
          )}
        </div>

        <aside className="module-list">
          <h2>Module</h2>
          {modules.map(module => {
            const moduleProgress = getModuleProgress(module.id);
            const status = moduleProgress?.status || 'unknown';

            return (
              <button
                key={module.id}
                className="module-card"
                onClick={() => onModuleSelect(module.id)}
                style={{
                  borderLeft: `4px solid ${getProgressColor(status)}`
                }}
              >
                <div className="module-header">
                  <h3>{module.name}</h3>
                  <span className={`difficulty difficulty-${module.difficulty}`}>
                    {'★'.repeat(module.difficulty)}
                  </span>
                </div>
                <p className="module-description">{module.description}</p>
                <div className="module-stats">
                  <span>{module.terms.length} Begriffe</span>
                  {moduleProgress && (
                    <span className="accuracy">
                      {Math.round(moduleProgress.accuracy)}% Genauigkeit
                    </span>
                  )}
                </div>
                {moduleProgress && (
                  <div className="mini-progress-bar">
                    <div
                      className="mini-progress-fill"
                      style={{
                        width: `${moduleProgress.accuracy}%`,
                        backgroundColor: getProgressColor(status)
                      }}
                    />
                  </div>
                )}
              </button>
            );
          })}
        </aside>
      </div>
    </div>
  );
}

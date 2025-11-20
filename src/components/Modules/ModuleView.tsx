import { useState, useEffect } from 'react';
import type { ModuleData, GameState, LearningMode } from '../../types/anatomy';
import { progressTracker } from '../../utils/progressTracker';
import JointModule from './JointModule';
import SpineModule from './SpineModule';
import JointBuilderModule from './JointBuilderModule';
import PelvisSkullModule from './PelvisSkullModule';
import MuscleModule from './MuscleModule';
import GameHUD from '../UI/GameHUD';
import './ModuleView.css';

interface ModuleViewProps {
  module: ModuleData;
  onBack: () => void;
}

export default function ModuleView({ module, onBack }: ModuleViewProps) {
  const [gameState, setGameState] = useState<GameState>({
    currentModule: module,
    score: 0,
    streak: 0,
    timeRemaining: 120,
    correctAnswers: 0,
    totalQuestions: module.terms.length,
    mode: 'speed-drag' as LearningMode
  });

  const [isGameActive, setIsGameActive] = useState(false);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    let timer: number;
    if (isGameActive && gameState.timeRemaining > 0) {
      timer = window.setInterval(() => {
        setGameState(prev => {
          if (prev.timeRemaining <= 1) {
            setIsGameActive(false);
            setShowResults(true);
            saveProgress();
            return { ...prev, timeRemaining: 0 };
          }
          return { ...prev, timeRemaining: prev.timeRemaining - 1 };
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isGameActive, gameState.timeRemaining]);

  const saveProgress = async () => {
    const accuracy = (gameState.correctAnswers / gameState.totalQuestions) * 100;
    await progressTracker.updateModuleProgress(
      module.id,
      gameState.score,
      accuracy
    );
  };

  const handleCorrectAnswer = () => {
    setGameState(prev => ({
      ...prev,
      correctAnswers: prev.correctAnswers + 1,
      score: prev.score + (10 * (prev.streak + 1)),
      streak: prev.streak + 1
    }));

    // Haptic feedback if supported
    if (navigator.vibrate) {
      navigator.vibrate(50);
    }
  };

  const handleWrongAnswer = () => {
    setGameState(prev => ({
      ...prev,
      streak: 0
    }));

    // Error haptic feedback
    if (navigator.vibrate) {
      navigator.vibrate([100, 50, 100]);
    }
  };

  const handleStartGame = (mode: LearningMode) => {
    setGameState(prev => ({
      ...prev,
      mode,
      score: 0,
      streak: 0,
      correctAnswers: 0,
      timeRemaining: 120
    }));
    setIsGameActive(true);
    setShowResults(false);
  };

  const handleRestartGame = () => {
    setShowResults(false);
    setIsGameActive(false);
  };

  const renderModule = () => {
    switch (module.type) {
      case 'joints':
        return (
          <JointModule
            module={module}
            gameState={gameState}
            onCorrectAnswer={handleCorrectAnswer}
            onWrongAnswer={handleWrongAnswer}
            isActive={isGameActive}
          />
        );
      case 'spine':
        return (
          <SpineModule
            module={module}
            gameState={gameState}
            onCorrectAnswer={handleCorrectAnswer}
            onWrongAnswer={handleWrongAnswer}
            isActive={isGameActive}
          />
        );
      case 'joint-builder':
        return (
          <JointBuilderModule
            module={module}
            gameState={gameState}
            onCorrectAnswer={handleCorrectAnswer}
            onWrongAnswer={handleWrongAnswer}
            isActive={isGameActive}
          />
        );
      case 'pelvis-skull':
        return (
          <PelvisSkullModule
            module={module}
            gameState={gameState}
            onCorrectAnswer={handleCorrectAnswer}
            onWrongAnswer={handleWrongAnswer}
            isActive={isGameActive}
          />
        );
      case 'muscles':
        return (
          <MuscleModule
            module={module}
            gameState={gameState}
            onCorrectAnswer={handleCorrectAnswer}
            onWrongAnswer={handleWrongAnswer}
            isActive={isGameActive}
          />
        );
      default:
        return <div>Modul nicht gefunden</div>;
    }
  };

  if (!isGameActive && !showResults) {
    return (
      <div className="module-start">
        <button className="back-button" onClick={onBack}>
          ← Zurück
        </button>

        <div className="module-intro">
          <h1 className="glow-blue">{module.name}</h1>
          <p className="module-intro-description">{module.description}</p>

          <div className="module-stats-grid">
            <div className="stat-card">
              <span className="stat-number">{module.terms.length}</span>
              <span className="stat-label">Begriffe</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">{'★'.repeat(module.difficulty)}</span>
              <span className="stat-label">Schwierigkeit</span>
            </div>
          </div>

          <div className="mode-selection">
            <h2>Wähle einen Modus:</h2>
            <div className="mode-grid">
              <button
                className="mode-button"
                onClick={() => handleStartGame('speed-drag')}
              >
                <h3>Speed Drag</h3>
                <p>Ziehe Begriffe auf die richtigen Positionen</p>
              </button>
              <button
                className="mode-button"
                onClick={() => handleStartGame('type-to-kill')}
              >
                <h3>Type to Kill</h3>
                <p>Tippe den Anfangsbuchstaben für Autovervollständigung</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showResults) {
    const accuracy = Math.round((gameState.correctAnswers / gameState.totalQuestions) * 100);

    return (
      <div className="results-screen">
        <div className="results-card card">
          <h1 className="glow-green">Geschafft!</h1>

          <div className="results-stats">
            <div className="result-stat">
              <span className="result-value glow-blue">{gameState.score}</span>
              <span className="result-label">Punkte</span>
            </div>
            <div className="result-stat">
              <span className="result-value glow-purple">{accuracy}%</span>
              <span className="result-label">Genauigkeit</span>
            </div>
            <div className="result-stat">
              <span className="result-value glow-yellow">{gameState.correctAnswers}/{gameState.totalQuestions}</span>
              <span className="result-label">Richtig</span>
            </div>
          </div>

          <div className="results-actions">
            <button onClick={handleRestartGame} className="button-success">
              Nochmal spielen
            </button>
            <button onClick={onBack}>
              Zum Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="module-view">
      <GameHUD
        score={gameState.score}
        streak={gameState.streak}
        timeRemaining={gameState.timeRemaining}
        correctAnswers={gameState.correctAnswers}
        totalQuestions={gameState.totalQuestions}
        onBack={onBack}
      />

      <div className="module-content">
        {renderModule()}
      </div>
    </div>
  );
}

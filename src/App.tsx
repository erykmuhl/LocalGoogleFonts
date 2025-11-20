import { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard/Dashboard';
import ModuleView from './components/Modules/ModuleView';
import { progressTracker } from './utils/progressTracker';
import type { ModuleData } from './types/anatomy';
import { getModuleById } from './data/modules';
import './App.css';

function App() {
  const [currentModule, setCurrentModule] = useState<ModuleData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initialize progress tracker
    progressTracker.init().then(() => {
      setIsLoading(false);
    });
  }, []);

  const handleModuleSelect = (moduleId: string) => {
    const module = getModuleById(moduleId);
    if (module) {
      setCurrentModule(module);
    }
  };

  const handleBackToDashboard = () => {
    setCurrentModule(null);
  };

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <h2 className="glow-blue">AnatoRush lädt...</h2>
      </div>
    );
  }

  return (
    <div className="app">
      {currentModule ? (
        <ModuleView module={currentModule} onBack={handleBackToDashboard} />
      ) : (
        <Dashboard onModuleSelect={handleModuleSelect} />
      )}
    </div>
  );
}

export default App;

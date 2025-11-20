// AnatoRush - Type Definitions

export type ModuleType = 'joints' | 'spine' | 'joint-builder' | 'pelvis-skull' | 'muscles';

export type LearningMode = 'speed-drag' | 'type-to-kill' | 'pencil-mode' | 'color-match';

export type ProgressStatus = 'unknown' | 'started' | 'mastered';

export interface AnatomicalTerm {
  id: string;
  german: string;
  latin: string;
  description?: string;
  category: string;
}

export interface LabelPosition {
  x: number;
  y: number;
  z: number;
  termId: string;
  filled: boolean;
}

export interface ModuleData {
  id: string;
  name: string;
  type: ModuleType;
  description: string;
  bodyRegion: 'head' | 'spine' | 'torso' | 'pelvis' | 'limbs';
  difficulty: 1 | 2 | 3 | 4 | 5;
  terms: AnatomicalTerm[];
  labels: LabelPosition[];
}

export interface GameState {
  currentModule: ModuleData | null;
  score: number;
  streak: number;
  timeRemaining: number;
  correctAnswers: number;
  totalQuestions: number;
  mode: LearningMode;
}

export interface UserProgress {
  moduleId: string;
  status: ProgressStatus;
  accuracy: number;
  lastAttempt: Date;
  bestScore: number;
  attempts: number;
}

// Joint Types
export interface JointType {
  id: string;
  german: string;
  latin: string;
  type: 'scharniergelenk' | 'kugelgelenk' | 'sattelgelenk' | 'eigelenk' | 'zapfengelenk';
  movements: string[];
  examples: string[];
}

// Spine Data
export interface Vertebra {
  id: string;
  section: 'HWS' | 'BWS' | 'LWS' | 'Kreuzbein' | 'Steißbein';
  number: number;
  parts: {
    german: string;
    latin: string;
  }[];
}

// Muscle Data
export interface Muscle {
  id: string;
  german: string;
  latin: string;
  location: string;
  function: string;
  color: string;
}

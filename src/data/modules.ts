import type { ModuleData, AnatomicalTerm } from '../types/anatomy';

// Module 1: Joints (Gelenklehre)
const jointTerms: AnatomicalTerm[] = [
  {
    id: 'j1',
    german: 'Gelenkkopf',
    latin: 'Caput articulare',
    category: 'joint',
    description: 'Der konvexe Teil des Gelenks'
  },
  {
    id: 'j2',
    german: 'Gelenkpfanne',
    latin: 'Fossa articularis',
    category: 'joint',
    description: 'Der konkave Teil des Gelenks'
  },
  {
    id: 'j3',
    german: 'Gelenkknorpel',
    latin: 'Cartilago articularis',
    category: 'joint',
    description: 'Hyaliner Knorpel auf den Gelenkflächen'
  },
  {
    id: 'j4',
    german: 'Gelenkkapsel',
    latin: 'Capsula articularis',
    category: 'joint',
    description: 'Umschließt die Gelenkhöhle'
  },
  {
    id: 'j5',
    german: 'Gelenkschmiere',
    latin: 'Synovia',
    category: 'joint',
    description: 'Ernährt den Knorpel und schmiert das Gelenk'
  },
  {
    id: 'j6',
    german: 'Gelenkspalt',
    latin: 'Cavitas articularis',
    category: 'joint',
    description: 'Spaltraum zwischen den Gelenkflächen'
  },
  {
    id: 'j7',
    german: 'Knochenhaut',
    latin: 'Periost',
    category: 'bone',
    description: 'Außenhaut des Knochens'
  },
  {
    id: 'j8',
    german: 'Schwammknochen',
    latin: 'Spongiosa',
    category: 'bone',
    description: 'Schwammartige Knochenstruktur'
  }
];

// Module 2: Spine (Wirbelsäule)
const spineTerms: AnatomicalTerm[] = [
  {
    id: 's1',
    german: 'Halswirbelsäule',
    latin: 'Columna vertebralis cervicalis',
    category: 'spine',
    description: '7 Wirbel (C1-C7)'
  },
  {
    id: 's2',
    german: 'Brustwirbelsäule',
    latin: 'Columna vertebralis thoracica',
    category: 'spine',
    description: '12 Wirbel (Th1-Th12)'
  },
  {
    id: 's3',
    german: 'Lendenwirbelsäule',
    latin: 'Columna vertebralis lumbalis',
    category: 'spine',
    description: '5 Wirbel (L1-L5)'
  },
  {
    id: 's4',
    german: 'Kreuzbein',
    latin: 'Os sacrum',
    category: 'spine',
    description: '5 verwachsene Wirbel'
  },
  {
    id: 's5',
    german: 'Steißbein',
    latin: 'Os coccygis',
    category: 'spine',
    description: '4-5 verwachsene Wirbel'
  },
  {
    id: 's6',
    german: 'Wirbelkörper',
    latin: 'Corpus vertebrae',
    category: 'vertebra',
    description: 'Tragender Teil des Wirbels'
  },
  {
    id: 's7',
    german: 'Wirbelbogen',
    latin: 'Arcus vertebrae',
    category: 'vertebra',
    description: 'Schützt das Rückenmark'
  },
  {
    id: 's8',
    german: 'Dornfortsatz',
    latin: 'Processus spinosus',
    category: 'vertebra',
    description: 'Nach hinten gerichteter Fortsatz'
  },
  {
    id: 's9',
    german: 'Querfortsatz',
    latin: 'Processus transversus',
    category: 'vertebra',
    description: 'Seitlich gerichteter Fortsatz'
  },
  {
    id: 's10',
    german: 'Faserknorpelring',
    latin: 'Anulus fibrosus',
    category: 'disc',
    description: 'Äußerer Ring der Bandscheibe'
  },
  {
    id: 's11',
    german: 'Gallertartiger Kern',
    latin: 'Nucleus pulposus',
    category: 'disc',
    description: 'Dämpft Stöße ab'
  }
];

// Module 3: Pelvis and Skull
const pelvisSkullTerms: AnatomicalTerm[] = [
  {
    id: 'p1',
    german: 'Darmbein',
    latin: 'Os ilium',
    category: 'pelvis',
    description: 'Oberer Teil des Hüftbeins'
  },
  {
    id: 'p2',
    german: 'Sitzbein',
    latin: 'Os ischii',
    category: 'pelvis',
    description: 'Unterer hinterer Teil des Hüftbeins'
  },
  {
    id: 'p3',
    german: 'Schambein',
    latin: 'Os pubis',
    category: 'pelvis',
    description: 'Vorderer Teil des Hüftbeins'
  },
  {
    id: 'p4',
    german: 'Kreuzbein',
    latin: 'Os sacrum',
    category: 'pelvis',
    description: '5 verwachsene Wirbel'
  },
  {
    id: 'p5',
    german: 'Schambeinfuge',
    latin: 'Symphysis pubica',
    category: 'pelvis',
    description: 'Verbindung der beiden Schambeine'
  },
  {
    id: 'sk1',
    german: 'Stirnbein',
    latin: 'Os frontale',
    category: 'skull',
    description: 'Vorderer oberer Teil des Schädels'
  },
  {
    id: 'sk2',
    german: 'Scheitelbein',
    latin: 'Os parietale',
    category: 'skull',
    description: 'Seitlicher oberer Teil des Schädels'
  },
  {
    id: 'sk3',
    german: 'Hinterhauptbein',
    latin: 'Os occipitale',
    category: 'skull',
    description: 'Hinterer unterer Teil des Schädels'
  },
  {
    id: 'sk4',
    german: 'Unterkiefer',
    latin: 'Mandibula',
    category: 'skull',
    description: 'Einziger beweglicher Schädelknochen'
  },
  {
    id: 'sk5',
    german: 'Oberkiefer',
    latin: 'Maxilla',
    category: 'skull',
    description: 'Trägt die oberen Zähne'
  }
];

// Module 4: Muscles
const muscleTerms: AnatomicalTerm[] = [
  {
    id: 'm1',
    german: 'Kopfwender',
    latin: 'M. sternocleidomastoideus',
    category: 'muscle-neck',
    description: 'Dreht und neigt den Kopf'
  },
  {
    id: 'm2',
    german: 'Deltamuskel',
    latin: 'M. deltoideus',
    category: 'muscle-shoulder',
    description: 'Hebt den Arm'
  },
  {
    id: 'm3',
    german: 'Großer Brustmuskel',
    latin: 'M. pectoralis major',
    category: 'muscle-chest',
    description: 'Zieht den Arm nach vorn'
  },
  {
    id: 'm4',
    german: 'Zweiköpfiger Oberarmmuskel',
    latin: 'M. biceps brachii',
    category: 'muscle-arm',
    description: 'Beugt den Unterarm'
  },
  {
    id: 'm5',
    german: 'Dreiköpfiger Oberarmmuskel',
    latin: 'M. triceps brachii',
    category: 'muscle-arm',
    description: 'Streckt den Unterarm'
  },
  {
    id: 'm6',
    german: 'Gerader Bauchmuskel',
    latin: 'M. rectus abdominis',
    category: 'muscle-abdomen',
    description: 'Beugt den Rumpf'
  },
  {
    id: 'm7',
    german: 'Schräger Bauchmuskel',
    latin: 'M. obliquus externus abdominis',
    category: 'muscle-abdomen',
    description: 'Dreht und neigt den Rumpf'
  },
  {
    id: 'm8',
    german: 'Schneidermuskel',
    latin: 'M. sartorius',
    category: 'muscle-leg',
    description: 'Längster Muskel des Körpers'
  },
  {
    id: 'm9',
    german: 'Vierschenkliger Oberschenkelmuskel',
    latin: 'M. quadriceps femoris',
    category: 'muscle-leg',
    description: 'Streckt das Knie'
  },
  {
    id: 'm10',
    german: 'Zweiköpfiger Oberschenkelmuskel',
    latin: 'M. biceps femoris',
    category: 'muscle-leg',
    description: 'Beugt das Knie'
  },
  {
    id: 'm11',
    german: 'Wadenmuskel',
    latin: 'M. gastrocnemius',
    category: 'muscle-leg',
    description: 'Hebt die Ferse'
  }
];

export const modules: ModuleData[] = [
  {
    id: 'mod-joints',
    name: 'Gelenklehre',
    type: 'joints',
    description: 'Lerne den Aufbau der Gelenke und ihre Bestandteile',
    bodyRegion: 'limbs',
    difficulty: 1,
    terms: jointTerms,
    labels: [] // Will be populated when 3D model is loaded
  },
  {
    id: 'mod-spine',
    name: 'Wirbelsäule',
    type: 'spine',
    description: 'Erkunde die Wirbelsäule und ihre Abschnitte',
    bodyRegion: 'spine',
    difficulty: 2,
    terms: spineTerms,
    labels: []
  },
  {
    id: 'mod-pelvis-skull',
    name: 'Becken & Schädel',
    type: 'pelvis-skull',
    description: 'Lerne die Knochen des Beckens und Schädels',
    bodyRegion: 'pelvis',
    difficulty: 3,
    terms: pelvisSkullTerms,
    labels: []
  },
  {
    id: 'mod-muscles',
    name: 'Muskulatur',
    type: 'muscles',
    description: 'Identifiziere die wichtigsten Muskeln des Körpers',
    bodyRegion: 'torso',
    difficulty: 4,
    terms: muscleTerms,
    labels: []
  }
];

export const getModuleById = (id: string): ModuleData | undefined => {
  return modules.find(mod => mod.id === id);
};

export const getModulesByDifficulty = (difficulty: number): ModuleData[] => {
  return modules.filter(mod => mod.difficulty === difficulty);
};

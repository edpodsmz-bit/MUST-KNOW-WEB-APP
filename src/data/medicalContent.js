import { daysFromNow } from '../utils/dates';

export const SUBJECTS = [
  'All',
  'Anatomy',
  'Physiology',
  'Biochemistry',
  'Pathology',
  'Pharmacology',
  'Microbiology',
  'Forensic Medicine & Toxicology',
  'Community Medicine (Preventive & Social Medicine / PSM)',
  'Ophthalmology',
  'Otorhinolaryngology (ENT)',
  'General Medicine',
  'General Surgery',
  'Obstetrics & Gynecology (OBG)',
  'Pediatrics',
  'Orthopedics',
  'Dermatology, Venereology & Leprology',
  'Psychiatry',
  'Anesthesiology',
  'Radiodiagnosis (Radiology)',
];

export const EXAMS = ['NEET PG', 'INI-CET', 'FMGE'];

export const SAMPLE_VIDEOS = [
  {
id: 'vid-rad-1',
title: 'Must-Know 1 RADIOLOGY BASICS',
subject: 'Radiodiagnosis (Radiology)',
topic: 'Imaging Terminologies, Radiation Classification & Radiation Doses',
exam: 'NEET PG • INI-CET • FMGE',
duration: '01:41',
uploadedAt: 'Today',
isRecent: true,
mustKnow: true,
instructor: 'ED PODS Faculty',
accentFrom: '#0891b2',
accentTo: '#0f172a',
embedUrl: 'https://www.instagram.com/reel/DhMbbWdIKtI/?utm_source=ig_web_copy_link&evlk=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
summary: 'Three high-yield radiology tables covering imaging terminologies, ionising versus non-ionising radiation, and radiation doses of common investigations.',
timestamps: [
{ time: '00:00', label: 'Introduction – Three Must-Know Tables' },
{ time: '00:15', label: 'Imaging Terminologies' },
{ time: '00:38', label: 'Ionising vs Non-Ionising Radiation' },
{ time: '01:00', label: 'Radiation Doses' },
{ time: '01:25', label: 'Active Recall Challenge' },
],
pearls: [
'X-ray: Lucent / Opaque; CT: Hypodense / Hyperdense.',
'MRI: Hypointense / Hyperintense; USG: Hypoechoic / Hyperechoic.',
'USG and MRI use non-ionising radiation.',
'Remember the CT dose sequence: Head – 2, Chest – 5, Abdomen – 10 mSv.',
'Test yourself by recalling all three tables without looking at the answers.',
],
},
  {
id: 'vid-rad-2',
title: 'Must-Know 2 CT BASICS',
subject: 'Radiodiagnosis (Radiology)',
topic: 'CT Types / Hounsfield Units / Investigation of Choice',
exam: 'NEET PG',
duration: '02:00',
uploadedAt: 'Today',
isRecent: true,
mustKnow: true,
instructor: 'ED PODS Faculty',
accentFrom: '#0891b2',
accentTo: '#0f172a',
embedUrl: 'https://www.instagram.com/reel/DhNxVBnSwp_/?utm_source=ig_web_copy_link&fqnt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
summary: 'Rapid revision of NCCT, CECT, HRCT, Hounsfield units and high-yield CT investigations of choice.',
timestamps: [
{ time: '00:00', label: 'Types of CT – NCCT, CECT & HRCT' },
{ time: '00:34', label: 'Hounsfield Units (HU)' },
{ time: '01:00', label: 'CT – Investigation of Choice' },
{ time: '01:40', label: 'Quick Memory Check' },
],
pearls: [
'NCCT is the investigation of choice for acute intracranial haemorrhage.',
'CECT uses intravenous iodinated contrast.',
'HRCT provides detailed evaluation of lung parenchyma.',
'Water = 0 HU; Air = -1000 HU.',
'Acute blood = 60–90 HU.',
'Periventricular calcification – CMV.',
'Parenchymal calcification – Toxoplasmosis.',
'Gallstones – USG is the investigation of choice.',
'Metallic foreign body – Initial X-ray; IOC: NCCT; MRI contraindicated.',
],
},
{
  id: 'vid-rad-3',
  title: 'Must know -3 MRI Sequences & Investigation of Choice',
  subject: 'Radiodiagnosis (Radiology)',
  topic: 'MRI – T1, T2, FLAIR, STIR, SWI, DWI, ADC & DTI',
  exam: 'NEET PG',
  duration: '01:33',
  uploadedAt: 'Today',
  isRecent: true,
  mustKnow: true,
  instructor: 'ED PODS Faculty',
  accentFrom: '#0891b2',
  accentTo: '#0f172a',
  embedUrl: 'https://www.instagram.com/reel/DhPNrwXs9Bj/?utm_source=ig_web_copy_link&dmpr=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
  summary: 'Master MRI signal characteristics, important MRI sequences and high-yield investigation-of-choice associations.',
  timestamps: [
    { time: '00:00', label: 'T1 vs T2 vs FLAIR' },
    { time: '00:20', label: 'STIR & SWI sequences' },
    { time: '00:40', label: 'DWI, ADC & diffusion restriction' },
    { time: '01:00', label: 'DTI – White matter tracts' },
    { time: '01:15', label: 'MRI – Investigation of Choice' },
  ],
  pearls: [
    'T1: Fat bright, fluid dark.',
    'T2: Fluid bright, white matter relatively dark.',
    'FLAIR: T2-weighted image with CSF suppression.',
    'STIR: Fat suppression – detects bone marrow edema.',
    'SWI: Sensitive to blood products – important in diffuse axonal injury.',
    'DWI bright + ADC dark = true diffusion restriction.',
    'Acute ischemic stroke: DWI and ADC are key sequences.',
    'DTI: Demonstrates white matter fibre tracts.',
    'MRI is preferred for evaluating ligaments, cartilage and soft tissues.',
  ],
},
{
    id: 'vid-rad-4',
    title: 'USG BASICS',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Ultrasound / Doppler USG',
    exam: 'NEET PG',
    duration: '01:33',
    uploadedAt: 'Today',
    isRecent: true,
    mustKnow: true,
    instructor: 'ED PODS Faculty',
    accentFrom: '#0891b2',
    accentTo: '#0f172a',
    embedUrl: 'https://www.instagram.com/reel/DhQU9HEhL8O/?utm_source=ig_web_copy_link',
    summary: 'Rapid revision of basic USG findings, Doppler types, waveforms, DVT diagnosis, Mickey Mouse sign and arterial imaging.',
    timestamps: [
      { time: '00:00', label: 'Basic USG Findings' },
      { time: '00:15', label: 'Types of Doppler USG' },
      { time: '00:29', label: 'Doppler Waveforms' },
      { time: '00:42', label: 'DVT – Doppler Findings' },
      { time: '00:55', label: 'USG Thumb Rules' },
      { time: '01:13', label: 'Mickey Mouse Sign' },
      { time: '01:21', label: 'Arterial Disease Imaging' },
    ],
    pearls: [
      'Posterior acoustic shadowing → Stones; dirty shadowing → Air.',
      'Anechoic with posterior enhancement → Fluid / cysts.',
      'Duplex = B-mode + Colour Doppler.',
      'Triplex = B-mode + Colour Doppler + Spectral Doppler.',
      'Triphasic waveform → Normal peripheral arteries.',
      'DVT → Non-compressible vein with absent flow.',
      'Mickey Mouse sign → Saphenofemoral junction (SFJ).',
      'Arterial disease: First Doppler USG; IOC CT angiography; Gold standard DSA.',
    ],
},
];

export const SAMPLE_FLASHCARDS = [ 
  {
    id: 'fc-rad-img-1',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'RADIOLOGY BASICS',
    exam: 'NEET PG',
    frontImage: './cards/RAD-1-B.png',
    backImage: './cards/RAD-1-F.png',
    question: '',
    answer: '',
    pearl: '',
  },
  {
    id: 'fc-rad-img-2',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'CT BASICS',
    exam: 'NEET PG',
    frontImage: './cards/RAD-2-B.png',
    backImage: './cards/RAD-2-F.png',
    question: '',
    answer: '',
    pearl: '',
  },
  {
    id: 'fc-rad-img-3',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'MRI BASICS', 
    exam: 'NEET PG',
    frontImage: './cards/RAD-3-B.jpeg',
    backImage: './cards/RAD-3-F.jpeg',
    question: '',
    answer: '',
    pearl: '',
  },
    {
    id: 'fc-rad-img-4',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'USG BASICS', 
    exam: 'NEET PG',
    frontImage: './cards/8307D917-4E66-40A6-ACE1-5B097DC52F1F.png',
    backImage: './cards/1ED5E727-DF09-4C57-8029-1BA7CAF64426.png',
    question: '',
    answer: '',
    pearl: '',
  },
];

export const SAMPLE_MCQS = [
    // ==========================================
  // MUST-KNOW 4 – ULTRASOUND / DOPPLER USG
  // VIDEO ID: vid-rad-4
  // ==========================================

  {
    id: 'mcq-rad-4-1',
    videoId: 'vid-rad-4',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Ultrasound / Doppler USG',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'A gallbladder calculus on ultrasonography typically produces which finding?',
    options: [
      'Posterior acoustic enhancement',
      'Posterior acoustic shadowing',
      'Reverberation artefact only',
      'Anechoic appearance without shadowing'
    ],
    correctIndex: 1,
    explanation: 'Gallstones typically appear echogenic and produce posterior acoustic shadowing.',
    pearl: 'Stone → Posterior acoustic shadowing.'
  },
  {
    id: 'mcq-rad-4-2',
    videoId: 'vid-rad-4',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Ultrasound / Doppler USG',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'An anechoic lesion with posterior acoustic enhancement on USG most likely represents:',
    options: [
      'A calcified lesion',
      'A fluid-filled structure',
      'Air',
      'A bone lesion'
    ],
    correctIndex: 1,
    explanation: 'Fluid-filled structures allow sound waves to pass through with relatively little attenuation, producing posterior acoustic enhancement.',
    pearl: 'Anechoic + posterior enhancement → Fluid / cyst.'
  },
  {
    id: 'mcq-rad-4-3',
    videoId: 'vid-rad-4',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Ultrasound / Doppler USG',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'Which combination correctly describes Triplex ultrasonography?',
    options: [
      'B-mode + Colour Doppler',
      'B-mode + Spectral Doppler',
      'B-mode + Colour Doppler + Spectral Doppler',
      'Colour Doppler + CT angiography'
    ],
    correctIndex: 2,
    explanation: 'Triplex USG combines B-mode imaging, Colour Doppler and Spectral Doppler.',
    pearl: 'Duplex = B-mode + Colour Doppler. Triplex = B-mode + Colour + Spectral Doppler.'
  },
  {
    id: 'mcq-rad-4-4',
    videoId: 'vid-rad-4',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Ultrasound / Doppler USG',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'In conventional Colour Doppler imaging, red colour generally indicates blood flow:',
    options: [
      'Away from the probe',
      'Towards the probe',
      'With high velocity only',
      'With turbulent flow only'
    ],
    correctIndex: 1,
    explanation: 'In the conventional BART colour convention, red indicates flow towards the probe and blue indicates flow away from the probe. The colour map can be reversed.',
    pearl: 'BART → Blue Away, Red Towards.'
  },
  {
    id: 'mcq-rad-4-5',
    videoId: 'vid-rad-4',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Ultrasound / Doppler USG',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'A triphasic Doppler waveform is typically seen in:',
    options: [
      'Normal peripheral arteries',
      'Normal peripheral veins',
      'Deep vein thrombosis',
      'Portal hypertension'
    ],
    correctIndex: 0,
    explanation: 'A triphasic waveform is the typical normal Doppler waveform of peripheral extremity arteries.',
    pearl: 'Triphasic waveform → Normal peripheral arterial flow.'
  },
  {
    id: 'mcq-rad-4-6',
    videoId: 'vid-rad-4',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Ultrasound / Doppler USG',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'A patient is suspected to have deep vein thrombosis. Which Doppler finding supports the diagnosis?',
    options: [
      'Completely compressible vein',
      'Non-compressible vein',
      'Normal venous flow',
      'Triphasic arterial waveform'
    ],
    correctIndex: 1,
    explanation: 'A thrombus within a vein prevents normal compression. Venous non-compressibility is a key diagnostic finding in compression ultrasonography.',
    pearl: 'DVT → Non-compressible vein.'
  },
  {
    id: 'mcq-rad-4-7',
    videoId: 'vid-rad-4',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Ultrasound / Doppler USG',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'The Mickey Mouse sign on ultrasonography is associated with which anatomical region?',
    options: [
      'Porta hepatis',
      'Saphenofemoral junction',
      'Popliteal fossa',
      'Carotid bifurcation'
    ],
    correctIndex: 1,
    explanation: 'The Mickey Mouse sign is seen at the saphenofemoral junction. The common femoral artery and common femoral vein form the two rounded structures, with the great saphenous vein forming the superficial component.',
    pearl: 'Mickey Mouse sign → SFJ. Identify CFA, CFV and GSV.'
  },
  {
    id: 'mcq-rad-4-8',
    videoId: 'vid-rad-4',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Ultrasound / Doppler USG',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'Which investigation is commonly used as the initial non-invasive imaging modality for suspected peripheral arterial disease?',
    options: [
      'Digital subtraction angiography',
      'CT angiography',
      'USG Doppler',
      'MRI angiography'
    ],
    correctIndex: 2,
    explanation: 'Duplex USG Doppler is a commonly used non-invasive investigation for evaluating peripheral arterial disease.',
    pearl: 'PAD → Duplex Doppler for initial non-invasive assessment.'
  },
  {
    id: 'mcq-rad-4-9',
    videoId: 'vid-rad-4',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Ultrasound / Doppler USG',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'Which ultrasound view is used to identify free intraperitoneal fluid in the hepatorenal recess?',
    options: [
      'Splenorenal view',
      'Morrison’s pouch view',
      'Suprapubic view',
      'Subxiphoid cardiac view'
    ],
    correctIndex: 1,
    explanation: 'Morrison’s pouch is the hepatorenal recess between the liver and right kidney. It is an important site to assess for free fluid during FAST examination.',
    pearl: 'Morrison’s pouch → Hepatorenal recess → RUQ FAST view.'
  },
  {
    id: 'mcq-rad-4-10',
    videoId: 'vid-rad-4',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Ultrasound / Doppler USG',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'Which investigation is used as the first-line imaging modality for suspected lower-limb deep vein thrombosis?',
    options: [
      'CT venography',
      'MR venography',
      'Compression venous Doppler USG',
      'Digital subtraction angiography'
    ],
    correctIndex: 2,
    explanation: 'Compression venous ultrasonography with Doppler assessment is the first-line imaging investigation for suspected lower-limb DVT.',
    pearl: 'Suspected DVT → Compression venous Doppler USG.'
  },
];

// ED PODS 3-7-21 Programme stage definitions
export const REVISION_STAGES = [
  { day: 0, label: 'Day 0', name: 'Learn', short: 'Initial pod & notes' },
  { day: 3, label: 'Day 3', name: 'First Recall', short: 'Active recall check' },
  { day: 7, label: 'Day 7', name: 'Second Recall', short: 'Lock in core pearls' },
  { day: 21, label: 'Day 21', name: 'Final Recall', short: 'Long-term mastery' },
];

export const STAGE_DAYS = [0, 3, 7, 21];


export const DEFAULT_REVISIONS = [];


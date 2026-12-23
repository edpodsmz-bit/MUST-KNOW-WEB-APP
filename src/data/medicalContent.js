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
    videoId: 'vid-rad-1',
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
    videoId: 'vid-rad-2',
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
    videoId: 'vid-rad-3',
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
    videoId: 'vid-rad-4',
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

  // =====================================================
  // MUST KNOW 1 – RADIOLOGY BASICS
  // VIDEO ID: vid-rad-1
  // =====================================================

  {
    id: 'mcq-rad-1-1',
    videoId: 'vid-rad-1',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Must Know 1 – RADIOLOGY BASICS',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'The term used to describe a black appearance on a CT scan is:',
    options: ['Hyperechoic', 'Hypodense', 'Hypointense', 'Radiolucent'],
    correctIndex: 1,
    explanation: 'On CT, low-attenuation areas appear dark and are described as hypodense, while high-attenuation areas appear bright and are described as hyperdense.',
    pearl: 'CT: Hypodense = Dark; Hyperdense = Bright.'
  },
  {
    id: 'mcq-rad-1-2',
    videoId: 'vid-rad-1',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Must Know 1 – RADIOLOGY BASICS',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'A bright appearance on MRI is described as:',
    options: ['Hypointense', 'Hypoechoic', 'Hyperintense', 'Hyperdense'],
    correctIndex: 2,
    explanation: 'MRI uses signal intensity terminology. Bright areas are described as hyperintense, whereas dark areas are hypointense.',
    pearl: 'MRI: Hypointense = Dark; Hyperintense = Bright.'
  },
  {
    id: 'mcq-rad-1-3',
    videoId: 'vid-rad-1',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Must Know 1 – RADIOLOGY BASICS',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'The correct terminology for a black appearance on ultrasonography is:',
    options: ['Hypodense', 'Anechoic', 'Hypointense', 'Lucent'],
    correctIndex: 1,
    explanation: 'Anechoic structures produce no internal echoes and appear black on ultrasonography. Hypoechoic structures are relatively dark compared with surrounding tissues.',
    pearl: 'USG: Anechoic = Black; Hyperechoic = Bright.'
  },
  {
    id: 'mcq-rad-1-4',
    videoId: 'vid-rad-1',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Must Know 1 – RADIOLOGY BASICS',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'Which of the following imaging modalities uses non-ionising radiation?',
    options: ['CT scan', 'Mammography', 'MRI', 'DEXA scan'],
    correctIndex: 2,
    explanation: 'MRI uses magnetic fields and radiofrequency pulses rather than ionising radiation. Ultrasonography also uses non-ionising energy.',
    pearl: 'Non-ionising imaging: MRI and USG.'
  },
  {
    id: 'mcq-rad-1-5',
    videoId: 'vid-rad-1',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Must Know 1 – RADIOLOGY BASICS',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'Which of the following is an X-ray-based imaging investigation?',
    options: ['MRI', 'Ultrasonography', 'SPECT', 'Mammography'],
    correctIndex: 3,
    explanation: 'Mammography uses X-rays and therefore involves ionising radiation.',
    pearl: 'Mammography = X-ray-based imaging.'
  },
  {
    id: 'mcq-rad-1-6',
    videoId: 'vid-rad-1',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Must Know 1 – RADIOLOGY BASICS',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'Which of the following is associated with gamma-ray-based nuclear medicine imaging?',
    options: ['CT scan', 'SPECT', 'MRI', 'Mammography'],
    correctIndex: 1,
    explanation: 'SPECT uses gamma photons emitted by administered radiopharmaceuticals to generate tomographic images.',
    pearl: 'SPECT = Single Photon Emission Computed Tomography.'
  },
  {
    id: 'mcq-rad-1-7',
    videoId: 'vid-rad-1',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Must Know 1 – RADIOLOGY BASICS',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'What is the approximate effective radiation dose of a CT head?',
    options: ['0.02 mSv', '0.07 mSv', '2 mSv', '10 mSv'],
    correctIndex: 2,
    explanation: 'A typical CT head examination has an approximate effective radiation dose of 2 mSv, although the actual dose varies by protocol.',
    pearl: 'CT Head ≈ 2 mSv.'
  },
  {
    id: 'mcq-rad-1-8',
    videoId: 'vid-rad-1',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Must Know 1 – RADIOLOGY BASICS',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'Which is the correct approximate radiation dose sequence for CT head, CT chest and CT abdomen, respectively?',
    options: ['2, 5, 10 mSv', '5, 2, 10 mSv', '2, 10, 5 mSv', '1, 5, 15 mSv'],
    correctIndex: 0,
    explanation: 'Approximate effective doses are CT head 2 mSv, CT chest 5 mSv and CT abdomen 10 mSv. Actual doses vary with scanning protocol.',
    pearl: 'Remember: Head – 2, Chest – 5, Abdomen – 10 mSv.'
  },
  {
    id: 'mcq-rad-1-9',
    videoId: 'vid-rad-1',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Must Know 1 – RADIOLOGY BASICS',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'What is the approximate effective radiation dose of a chest X-ray?',
    options: ['0.02 mSv', '0.5 mSv', '1 mSv', '2 mSv'],
    correctIndex: 0,
    explanation: 'A standard chest X-ray has an approximate effective radiation dose of 0.02 mSv.',
    pearl: 'Chest X-ray ≈ 0.02 mSv.'
  },
  {
    id: 'mcq-rad-1-10',
    videoId: 'vid-rad-1',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Must Know 1 – RADIOLOGY BASICS',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'Which investigation has an approximate effective radiation dose of 10–12 mSv?',
    options: ['CT head', 'Mammography', 'PET scan', 'IVP'],
    correctIndex: 2,
    explanation: 'A PET examination may have an approximate effective dose of 10–12 mSv, depending on the radiopharmaceutical and protocol.',
    pearl: 'PET scan ≈ 10–12 mSv (protocol dependent).'
  },


  // =====================================================
  // MUST-KNOW 2 – CT BASICS
  // VIDEO ID: vid-rad-2
  // =====================================================

  {
    id: 'mcq-rad-2-1',
    videoId: 'vid-rad-2',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Must-Know 2 CT BASICS',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'Which CT technique is performed without intravenous contrast?',
    options: ['NCCT', 'CECT', 'HRCT', 'CT Angiography'],
    correctIndex: 0,
    explanation: 'NCCT (Non-Contrast CT) is performed without intravenous contrast administration.',
    pearl: 'NCCT = No IV contrast.'
  },
  {
    id: 'mcq-rad-2-2',
    videoId: 'vid-rad-2',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Must-Know 2 CT BASICS',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'Which contrast agent is commonly administered intravenously during CECT?',
    options: ['Barium sulphate', 'Iodinated contrast', 'Gadolinium', 'Air'],
    correctIndex: 1,
    explanation: 'CECT (Contrast-Enhanced CT) commonly uses intravenous iodinated contrast to enhance visualization of vascular and soft tissue structures.',
    pearl: 'CECT = IV iodinated contrast.'
  },
  {
    id: 'mcq-rad-2-3',
    videoId: 'vid-rad-2',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Must-Know 2 CT BASICS',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'Which CT technique provides detailed evaluation of lung parenchyma?',
    options: ['NCCT brain', 'CECT abdomen', 'HRCT chest', 'CT urography'],
    correctIndex: 2,
    explanation: 'HRCT (High-Resolution CT) provides detailed visualization of lung parenchyma, particularly the interstitial structures and small airways.',
    pearl: 'HRCT = Detailed lung parenchymal imaging.'
  },
  {
    id: 'mcq-rad-2-4',
    videoId: 'vid-rad-2',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Must-Know 2 CT BASICS',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'What is the Hounsfield Unit (HU) value of water?',
    options: ['-1000', '-100', '0', '+1000'],
    correctIndex: 2,
    explanation: 'Water is assigned a reference attenuation value of 0 HU on CT.',
    pearl: 'Water = 0 HU; Air = -1000 HU.'
  },
  {
    id: 'mcq-rad-2-5',
    videoId: 'vid-rad-2',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Must-Know 2 CT BASICS',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'What is the approximate HU range of acute blood on a non-contrast CT scan?',
    options: ['0–10 HU', '20–30 HU', '60–90 HU', '100–300 HU'],
    correctIndex: 2,
    explanation: 'Acute blood commonly appears hyperattenuating, with an approximate attenuation of 60–90 HU. The value can vary with haematocrit and other factors.',
    pearl: 'Acute blood ≈ 60–90 HU.'
  },
  {
    id: 'mcq-rad-2-6',
    videoId: 'vid-rad-2',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Must-Know 2 CT BASICS',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'Periventricular intracranial calcification is classically associated with which congenital infection?',
    options: ['Toxoplasmosis', 'Cytomegalovirus (CMV)', 'Tuberculosis', 'Neurocysticercosis'],
    correctIndex: 1,
    explanation: 'Congenital CMV infection is classically associated with periventricular intracranial calcifications.',
    pearl: 'Periventricular calcification = CMV.'
  },
  {
    id: 'mcq-rad-2-7',
    videoId: 'vid-rad-2',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Must-Know 2 CT BASICS',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'Diffuse intracranial parenchymal calcifications are classically associated with:',
    options: ['CMV', 'Toxoplasmosis', 'Rubella', 'Syphilis'],
    correctIndex: 1,
    explanation: 'Congenital toxoplasmosis is classically associated with diffuse or scattered intracranial parenchymal calcifications.',
    pearl: 'Diffuse parenchymal calcification = Toxoplasmosis.'
  },
  {
    id: 'mcq-rad-2-8',
    videoId: 'vid-rad-2',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Must-Know 2 CT BASICS',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'What is the first-line imaging investigation for suspected gallstones?',
    options: ['NCCT abdomen', 'CECT abdomen', 'Ultrasonography', 'MRI brain'],
    correctIndex: 2,
    explanation: 'Ultrasonography is the first-line imaging investigation for suspected gallstones.',
    pearl: 'Gallstones = USG.'
  },
  {
    id: 'mcq-rad-2-9',
    videoId: 'vid-rad-2',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Must-Know 2 CT BASICS',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'Which imaging modality is generally preferred initially for a suspected radiopaque metallic foreign body?',
    options: ['MRI', 'X-ray', 'HRCT', 'CECT'],
    correctIndex: 1,
    explanation: 'Plain X-ray is generally the initial investigation for a suspected radiopaque metallic foreign body. CT may be required for further localization or evaluation.',
    pearl: 'Metallic foreign body = Initial X-ray.'
  },
  {
    id: 'mcq-rad-2-10',
    videoId: 'vid-rad-2',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Must-Know 2 CT BASICS',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'Which is the preferred initial imaging investigation for acute intracranial haemorrhage following head trauma?',
    options: ['CECT brain', 'MRI brain', 'NCCT brain', 'HRCT brain'],
    correctIndex: 2,
    explanation: 'NCCT brain is the preferred initial imaging investigation in acute head trauma for detecting acute intracranial haemorrhage.',
    pearl: 'Acute head trauma with suspected haemorrhage = NCCT brain.'
  },


  // =====================================================
  // MUST-KNOW 3 – MRI SEQUENCES
  // VIDEO ID: vid-rad-3
  // =====================================================

  {
    id: 'mcq-rad-3-1',
    videoId: 'vid-rad-3',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'MRI – T1, T2, FLAIR, STIR, SWI, DWI, ADC & DTI',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'Which of the following structures appears hyperintense on a T1-weighted MRI image?',
    options: ['CSF', 'Fat', 'Cortical bone', 'Air'],
    correctIndex: 1,
    explanation: 'Fat appears hyperintense on T1-weighted MRI, whereas simple CSF appears hypointense.',
    pearl: 'T1: Fat bright, fluid dark.'
  },
  {
    id: 'mcq-rad-3-2',
    videoId: 'vid-rad-3',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'MRI – T1, T2, FLAIR, STIR, SWI, DWI, ADC & DTI',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'Which MRI sequence suppresses the signal from CSF while maintaining the hyperintensity of many pathological lesions?',
    options: ['T1-weighted imaging', 'T2-weighted imaging', 'FLAIR', 'DWI'],
    correctIndex: 2,
    explanation: 'FLAIR (Fluid Attenuated Inversion Recovery) is a T2-weighted sequence in which CSF signal is suppressed, making periventricular and other lesions more conspicuous.',
    pearl: 'FLAIR = T2-weighted imaging with CSF suppression.'
  },
  {
    id: 'mcq-rad-3-3',
    videoId: 'vid-rad-3',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'MRI – T1, T2, FLAIR, STIR, SWI, DWI, ADC & DTI',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'A patient with suspected bone marrow edema undergoes MRI. Which sequence is particularly useful for detecting this finding?',
    options: ['T1-weighted imaging', 'STIR', 'SWI', 'DTI'],
    correctIndex: 1,
    explanation: 'STIR (Short Tau Inversion Recovery) suppresses fat signal and highlights fluid-related changes such as bone marrow edema.',
    pearl: 'STIR = Fat suppression + bone marrow edema detection.'
  },
  {
    id: 'mcq-rad-3-4',
    videoId: 'vid-rad-3',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'MRI – T1, T2, FLAIR, STIR, SWI, DWI, ADC & DTI',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'Which MRI sequence is particularly sensitive for detecting microhemorrhages in diffuse axonal injury?',
    options: ['FLAIR', 'STIR', 'SWI', 'DWI'],
    correctIndex: 2,
    explanation: 'Susceptibility Weighted Imaging (SWI) is highly sensitive to susceptibility effects produced by blood products and is useful for detecting microhemorrhages in diffuse axonal injury.',
    pearl: 'Diffuse axonal injury – SWI is an important MRI sequence.'
  },
  {
    id: 'mcq-rad-3-5',
    videoId: 'vid-rad-3',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'MRI – T1, T2, FLAIR, STIR, SWI, DWI, ADC & DTI',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'An MRI brain shows a hyperintense lesion on DWI and a corresponding hypointense lesion on ADC. What does this indicate?',
    options: ['T2 shine-through', 'True diffusion restriction', 'Increased CSF flow', 'Fat suppression'],
    correctIndex: 1,
    explanation: 'True diffusion restriction produces high signal on DWI and low signal on the ADC map. This is classically seen in acute ischemic stroke.',
    pearl: 'DWI bright + ADC dark = True diffusion restriction.'
  },
  {
    id: 'mcq-rad-3-6',
    videoId: 'vid-rad-3',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'MRI – T1, T2, FLAIR, STIR, SWI, DWI, ADC & DTI',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'Which MRI sequence is particularly useful for early detection of acute ischemic infarction?',
    options: ['T1-weighted imaging', 'DWI', 'STIR', 'DTI'],
    correctIndex: 1,
    explanation: 'Diffusion Weighted Imaging detects restricted water molecule movement and can demonstrate acute ischemic infarction early.',
    pearl: 'Acute ischemic stroke – DWI is highly sensitive.'
  },
  {
    id: 'mcq-rad-3-7',
    videoId: 'vid-rad-3',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'MRI – T1, T2, FLAIR, STIR, SWI, DWI, ADC & DTI',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'Which MRI technique is used to visualize and assess the orientation of white matter fibre tracts in the brain?',
    options: ['SWI', 'FLAIR', 'DTI', 'STIR'],
    correctIndex: 2,
    explanation: 'Diffusion Tensor Imaging (DTI) evaluates the directionality of water diffusion and helps visualize white matter fibre tracts.',
    pearl: 'DTI = White matter tract imaging.'
  },
  {
    id: 'mcq-rad-3-8',
    videoId: 'vid-rad-3',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'MRI – T1, T2, FLAIR, STIR, SWI, DWI, ADC & DTI',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'Which of the following is the preferred imaging modality for evaluating suspected ligament and cartilage injuries?',
    options: ['Plain X-ray', 'CT scan', 'MRI', 'PET scan'],
    correctIndex: 2,
    explanation: 'MRI provides excellent soft tissue contrast and is preferred for evaluating ligaments, cartilage and other soft tissue structures.',
    pearl: 'Ligaments + cartilage + soft tissues = MRI.'
  },
  {
    id: 'mcq-rad-3-9',
    videoId: 'vid-rad-3',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'MRI – T1, T2, FLAIR, STIR, SWI, DWI, ADC & DTI',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'A patient presents with suspected sacroiliitis. Which MRI sequence is particularly useful for detecting associated bone marrow edema?',
    options: ['T1-weighted imaging', 'STIR', 'SWI', 'DTI'],
    correctIndex: 1,
    explanation: 'STIR suppresses fat signal and highlights bone marrow edema, making it useful in detecting active inflammatory changes associated with sacroiliitis.',
    pearl: 'Sacroiliitis with bone marrow edema – STIR.'
  },
  {
    id: 'mcq-rad-3-10',
    videoId: 'vid-rad-3',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'MRI – T1, T2, FLAIR, STIR, SWI, DWI, ADC & DTI',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question: 'Which of the following MRI sequences is based on gradient echo imaging and is particularly sensitive to magnetic susceptibility effects?',
    options: ['SWI', 'STIR', 'FLAIR', 'T1 spin echo'],
    correctIndex: 0,
    explanation: 'SWI is a gradient-echo-based MRI technique that exploits susceptibility differences and is sensitive to blood products and microbleeds.',
    pearl: 'SWI = Susceptibility + gradient echo.'
  },


  // =====================================================
  // MUST-KNOW 4 – ULTRASOUND / DOPPLER USG
  // VIDEO ID: vid-rad-4
  // =====================================================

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
  }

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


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
    id: 'fc-1',
    subject: 'Medicine',
    topic: 'Cardiology',
    exam: 'NEET PG',
    question: 'Which ECG leads localize an Inferior Wall STEMI, and which artery is most commonly occluded?',
    answer: 'Leads II, III, and aVF. Most commonly caused by Right Coronary Artery (RCA) occlusion.',
    pearl: 'ST elevation in lead III > lead II strongly favors RCA over LCx. Check V4R for RV infarction.',
  },
  {
    id: 'fc-2',
    subject: 'Pathology',
    topic: 'Immunology',
    exam: 'INI-CET',
    question: 'Which type of hypersensitivity reaction mediates Graves disease and Myasthenia gravis?',
    answer: 'Type II Hypersensitivity (receptor-mediated antibody dysfunction, non-cytotoxic).',
    pearl: 'Graves = TSH-receptor stimulating Ab; Myasthenia = ACh-receptor blocking Ab.',
  },
  {
    id: 'fc-3',
    subject: 'Pharmacology',
    topic: 'ANS Drugs',
    exam: 'FMGE',
    question: 'What is the earliest clinical sign of Magnesium Sulfate (MgSO4) toxicity?',
    answer: 'Loss of deep tendon reflexes (patellar reflex), occurring around 7–9 mEq/L.',
    pearl: 'Next: respiratory depression (>10 mEq/L), then cardiac arrest. Antidote: 10% IV Calcium Gluconate.',
  },
  {
    id: 'fc-4',
    subject: 'Surgery',
    topic: 'Trauma',
    exam: 'NEET PG',
    question: 'What is the single most important next step in a hemodynamically unstable blunt trauma patient with a positive FAST exam?',
    answer: 'Immediate Exploratory Laparotomy.',
    pearl: 'Do NOT send an unstable patient to the CT scanner ("donut of death").',
  },
  {
    id: 'fc-5',
    subject: 'Anatomy',
    topic: 'Upper Limb',
    exam: 'NEET PG',
    question: 'Which nerve roots are injured in Erb-Duchenne palsy, and what is the classic arm position?',
    answer: 'C5 and C6 roots (Erb point). Classic "waiter’s tip" or "policeman’s tip" deformity.',
    pearl: 'Adducted, internally rotated shoulder; extended elbow; pronated forearm.',
  },
  {
    id: 'fc-6',
    subject: 'OBG',
    topic: 'High-Risk Obstetrics',
    exam: 'FMGE',
    question: 'What are the three components of HELLP syndrome?',
    answer: 'Hemolysis (microangiopathic), Elevated Liver enzymes, and Low Platelets (<100,000/mm³).',
    pearl: 'Severe variant of preeclampsia; definitive treatment is prompt maternal stabilization & delivery.',
  },
  {
    id: 'fc-7',
    subject: 'Pediatrics',
    topic: 'Neonatology',
    exam: 'INI-CET',
    question: 'During neonatal resuscitation, at what heart rate do you start chest compressions, and what is the ratio?',
    answer: 'HR < 60/min despite 30 seconds of effective PPV. Ratio is 3 compressions : 1 ventilation.',
    pearl: 'Two-thumb encircling technique is preferred over two-finger technique.',
  },
  {
    id: 'fc-8',
    subject: 'Medicine',
    topic: 'Neurology',
    exam: 'NEET PG',
    question: 'What is the first-line antidote for acute benzodiazepine overdose?',
    answer: 'Flumazenil (competitive antagonist at the GABA-A benzodiazepine binding site).',
    pearl: 'Avoid in chronic BZD users or co-ingestion of TCAs because it can precipitate refractory seizures.',
  },
  {
    id: 'fc-9',
    subject: 'Pathology',
    topic: 'Hematology',
    exam: 'INI-CET',
    question: 'Which chromosomal translocation defines Acute Promyelocytic Leukemia (APL / M3)?',
    answer: 't(15;17) forming the PML-RARA fusion gene.',
    pearl: 'Presents with Auer rods (faggot cells) and DIC. Treated with ATRA (all-trans retinoic acid) + ATO.',
  },
  {
    id: 'fc-10',
    subject: 'Pharmacology',
    topic: 'Antimicrobials',
    exam: 'FMGE',
    question: 'Why does Red Man Syndrome occur with Vancomycin, and how is it prevented?',
    answer: 'Direct IgE-independent mast cell degranulation causing histamine release during rapid infusion.',
    pearl: 'Prevent by slowing the IV infusion rate (>1–2 hours) and premedicating with antihistamines.',
  },
  {
    id: 'fc-11',
    subject: 'Surgery',
    topic: 'Hepatobiliary',
    exam: 'NEET PG',
    question: 'List the three classic findings of Charcot triad in acute ascending cholangitis.',
    answer: '1. Fever (with rigors), 2. Jaundice, 3. Right Upper Quadrant (RUQ) pain.',
    pearl: 'Add Hypotension + Altered mental status = Reynolds pentad (surgical emergency).',
  },
  {
    id: 'fc-12',
    subject: 'Pediatrics',
    topic: 'Immunization',
    exam: 'FMGE',
    question: 'Which congenital immunodeficiency is associated with eczema, thrombocytopenia, and recurrent infections?',
    answer: 'Wiskott-Aldrich Syndrome (X-linked recessive, WAS gene mutation).',
    pearl: 'Mnemonic WATER: Wiskott-Aldrich, Thrombocytopenia, Eczema, Recurrent infections.',
  },
];

export const SAMPLE_MCQS = [
  {
    id: 'mcq-1',
    subject: 'Medicine',
    topic: 'Cardiology',
    exam: 'NEET PG',
    difficulty: 'High-Yield',
    question:
      'A 58-year-old man presents with crushing substernal chest pain and diaphoresis for 45 minutes. ECG shows ST elevation in leads II, III, and aVF (III > II) and hypotension (BP 86/54 mmHg) with clear lung fields and elevated JVP. Which medication is contraindicated?',
    options: [
      'Aspirin 300 mg chewed',
      'Sublingual Nitroglycerin',
      'IV Normal Saline bolus',
      'Clopidogrel loading dose',
    ],
    correctIndex: 1,
    explanation:
      'Inferior STEMI with ST elevation III > II, hypotension, clear lungs, and raised JVP indicates Right Ventricular (RV) infarction. RV MI is preload-dependent, so nitrates (venodilators) precipitate severe shock and are strictly contraindicated.',
    pearl: 'Always check right-sided lead V4R in inferior wall MI; treat hypotension with IV crystalloids.',
  },
  {
    id: 'mcq-2',
    subject: 'Pathology',
    topic: 'Hematology',
    exam: 'INI-CET',
    difficulty: 'Must Know',
    question:
      'A 28-year-old woman presents with gingival bleeding, ecchymoses, and prolonged PT/aPTT with low fibrinogen. Peripheral smear shows promyelocytes containing bundles of Auer rods. Which translocation is most likely present?',
    options: ['t(9;22)', 't(8;14)', 't(15;17)', 't(14;18)'],
    correctIndex: 2,
    explanation:
      'Bundles of Auer rods (faggot cells) with DIC strongly point to Acute Promyelocytic Leukemia (AML-M3), caused by t(15;17) fusing PML and RARA genes.',
    pearl: 'Initiate ATRA immediately on suspicion to reduce fatal DIC bleeding risk.',
  },
  {
    id: 'mcq-3',
    subject: 'Pharmacology',
    topic: 'ANS Drugs',
    exam: 'FMGE',
    difficulty: 'High-Yield',
    question:
      'A farmer presents with pinpoint pupils, profuse salivation, bronchorrhea, and fasciculations after pesticide exposure. After stabilizing the airway, which drug reverses muscarinic bronchorrhea first?',
    options: ['Pralidoxime (2-PAM)', 'Atropine', 'Physostigmine', 'Neostigmine'],
    correctIndex: 1,
    explanation:
      'Atropine is the immediate life-saving antidote for organophosphate poisoning because it competitively blocks muscarinic receptors and dries lethal bronchorrhea. Pralidoxime regenerates AChE (primarily reversing nicotinic effects like fasciculations).',
    pearl: 'End-point of atropinization: clear chest (absence of bronchorrhea/rales), NOT pupil size.',
  },
  {
    id: 'mcq-4',
    subject: 'Surgery',
    topic: 'Trauma',
    exam: 'NEET PG',
    difficulty: 'Must Know',
    question:
      'A 24-year-old biker arrives after a high-speed collision with BP 78/48 mmHg and pulse 132/min. Bedside FAST demonstrates free fluid in Morison pouch. What is the best next step?',
    options: [
      'Contrast-enhanced CT abdomen',
      'Diagnostic peritoneal lavage (DPL)',
      'Immediate exploratory laparotomy',
      'Serial abdominal exams q4h',
    ],
    correctIndex: 2,
    explanation:
      'Hemodynamic instability combined with a positive FAST exam is an absolute indication for immediate exploratory laparotomy to control intra-abdominal hemorrhage.',
    pearl: 'Morison pouch (hepatorenal recess) is the most dependent space in the supine patient.',
  },
  {
    id: 'mcq-5',
    subject: 'OBG',
    topic: 'High-Risk Obstetrics',
    exam: 'FMGE',
    difficulty: 'High-Yield',
    question:
      'A patient receiving intravenous MgSO4 for severe eclampsia develops absent patellar reflexes and respiratory rate of 10/min. What is the immediate treatment?',
    options: [
      'IV Potassium Chloride',
      'IV 10% Calcium Gluconate',
      'IV Naloxone',
      'Double the MgSO4 infusion',
    ],
    correctIndex: 1,
    explanation:
      'Absent deep tendon reflexes and bradypnea indicate severe magnesium toxicity. Immediately stop MgSO4 and administer 1 g (10 mL of 10%) IV calcium gluconate slowly over 3 minutes.',
    pearl: 'Monitor 3 things during MgSO4 therapy: Urine output (≥30 mL/hr), Respiratory rate (≥16/min), and Patellar reflexes.',
  },
  {
    id: 'mcq-6',
    subject: 'Anatomy',
    topic: 'Upper Limb',
    exam: 'NEET PG',
    difficulty: 'Standard',
    question:
      'A newborn delivered after shoulder dystocia keeps the right arm adducted, internally rotated, and pronated ("waiter’s tip"). Which spinal nerve roots are injured?',
    options: ['C5–C6', 'C7–C8', 'C8–T1', 'C3–C4'],
    correctIndex: 0,
    explanation:
      'Erb-Duchenne palsy results from traction injury to the upper trunk (C5–C6) of the brachial plexus at Erb point, weakening abductors and external rotators (supraspinatus, infraspinatus, deltoid) and flexors (biceps, brachialis).',
    pearl: 'Moro reflex is asymmetric (absent on the affected side) while grasp reflex remains intact.',
  },
  {
    id: 'mcq-7',
    subject: 'Pediatrics',
    topic: 'Neonatology',
    exam: 'INI-CET',
    difficulty: 'Must Know',
    question:
      'A term newborn remains limp with a heart rate of 52/min despite 30 seconds of effective positive pressure ventilation (chest rising well). What is the next action?',
    options: [
      'Continue PPV alone for 2 more minutes',
      'Begin chest compressions with 3:1 ratio',
      'Administer IV adenosine',
      'Place in radiant warmer and observe',
    ],
    correctIndex: 1,
    explanation:
      'Per NRP guidelines, when HR remains < 60/min despite 30 seconds of effective PPV (ventilation corrective steps completed), initiate coordinated chest compressions (3:1 ratio with 100% O2) and prepare epinephrine if HR stays < 60/min.',
    pearl: 'Use MRSOPA before escalating to confirm PPV is truly effective.',
  },
  {
    id: 'mcq-8',
    subject: 'Medicine',
    topic: 'Neurology',
    exam: 'NEET PG',
    difficulty: 'Standard',
    question:
      'A patient with chronic liver disease develops confusion, flapping tremor (asterixis), and elevated blood ammonia. Which agent lowers ammonia by trapping it as NH4+ in the gut?',
    options: ['Ondansetron', 'Lactulose', 'Omeprazole', 'Loperamide'],
    correctIndex: 1,
    explanation:
      'Lactulose is fermented by colonic bacteria into acidic metabolites, lowering gut pH and converting absorbable ammonia (NH3) into non-absorbable ammonium (NH4+), which is excreted in stool.',
    pearl: 'Titrate lactulose to achieve 2–3 soft bowel movements per day.',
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


export const DEFAULT_REVISIONS = [
  {
    id: 'rev-1',
    topicTitle: 'Acute Coronary Syndrome & ECG Localization',
    subject: 'Medicine',
    stageIndex: 1, // Currently at Day 3: First Recall
    nextDueDate: daysFromNow(0), // Due Today
    completedStages: [0],
    pearl: 'II, III, aVF elevation = Inferior MI. Check V4R before nitrates!',
    videoId: 'vid-1',
  },
  {
    id: 'rev-2',
    topicTitle: 'Hypersensitivity Reactions Types I–IV',
    subject: 'Pathology',
    stageIndex: 2, // Currently at Day 7: Second Recall
    nextDueDate: daysFromNow(-1), // Overdue
    completedStages: [0, 1],
    pearl: 'Graves & Myasthenia are Type II non-cytotoxic receptor-mediated.',
    videoId: 'vid-2',
  },
  {
    id: 'rev-3',
    topicTitle: 'Preeclampsia, Eclampsia & HELLP Protocol',
    subject: 'OBG',
    stageIndex: 3, // Currently at Day 21: Final Recall
    nextDueDate: daysFromNow(5),
    completedStages: [0, 1, 2],
    pearl: 'Earliest MgSO4 toxicity = absent patellar reflex. Antidote: Calcium gluconate.',
    videoId: 'vid-6',
  },
  {
    id: 'rev-4',
    topicTitle: 'Abdominal Trauma & FAST Exam Essentials',
    subject: 'Surgery',
    stageIndex: 0, // Day 0: Learn
    nextDueDate: daysFromNow(0),
    completedStages: [],
    pearl: 'Unstable + positive FAST = immediate exploratory laparotomy.',
    videoId: 'vid-4',
  },
  {
    id: 'rev-5',
    topicTitle: 'Neonatal Resuscitation & APGAR Pearls',
    subject: 'Pediatrics',
    stageIndex: 4, // Mastered (All 3-7-21 stages complete)
    nextDueDate: null,
    completedStages: [0, 1, 2, 3],
    pearl: 'HR < 60 after 30s effective PPV -> 3:1 chest compressions.',
    videoId: 'vid-7',
  },
];


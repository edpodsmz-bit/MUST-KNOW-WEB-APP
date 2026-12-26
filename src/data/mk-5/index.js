export default {
  video: {
    id: 'vid-rad-5',
    title: 'MUST-KNOW 5 CONTRAST MEDIA',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Contrast Media – Overview, Classification & Polytrauma CT',
    exam: 'NEET PG',
    duration: '02:00',
    uploadedAt: 'Today',
    isRecent: true,
    mustKnow: true,
    instructor: 'ED PODS Faculty',
    accentFrom: '#0891b2',
    accentTo: '#0f172a',
    embedUrl: 'https://www.instagram.com/reel/...',
    summary:
      'Rapid revision of iodinated contrast, gadolinium, SonoVue and barium sulfate, classification of ionic and non-ionic iodinated contrast media, I:P ratios, osmolality, important exam pearls and polytrauma whole-body CT protocol.',
    timestamps: [
      { time: '00:00', label: 'Contrast Media Overview' },
      { time: '00:25', label: 'Classification of Iodinated Contrast' },
      { time: '00:42', label: 'Ionic Contrast Media' },
      { time: '00:57', label: 'Non-Ionic Contrast Media' },
      { time: '01:13', label: 'Polytrauma Whole Body CT' },
      { time: '01:25', label: 'Quick Memory Check' },
    ],
    pearls: [
      'Iodinated contrast is used in X-ray and CT.',
      'Gadolinium is associated with Nephrogenic Systemic Fibrosis in severe CKD.',
      'SonoVue contains SF6 micro-bubbles and is safe in renal failure.',
      'Barium sulfate is contraindicated in perforation and obstruction.',
      'Ionic contrast agents generally end in -ate.',
      'Non-ionic contrast agents generally end in -ol.',
      'Ionic monomer: I:P ratio 3:2; HOCM.',
      'Ionic dimer: Ioxaglate; I:P ratio 6:2; LOCM.',
      'Non-ionic monomer: I:P ratio 3:1; LOCM.',
      'Non-ionic dimer: Iodixanol; I:P ratio 6:1; iso-osmolar.',
      'Iohexol is commonly used in CT scans.',
      'Polytrauma whole-body CT: NCCT head and C-spine; CECT chest and abdomen.',
    ],
  },
  flashcards: [
    {
      id: 'fc-rad-img-5',
      exam: 'NEET PG',
      frontImage: './cards/RAD-5-B.png',
      backImage: './cards/RAD-5-F.png',
      question:
        'Classify iodinated contrast media based on ionic nature, molecular structure, osmolality and I:P ratio.',
      answer:
        'IONIC:\nMonomer – HOCM, I:P 3:2.\nDimer – Ioxaglate, LOCM, I:P 6:2.\n\nNON-IONIC:\nMonomer – LOCM, I:P 3:1.\nDimer – Iodixanol, iso-osmolar, I:P 6:1.',
      pearl:
        'Ioxaglate = Ionic dimer. Iodixanol = Non-ionic dimer.',
    },
  ],
  mcqs: [
    {
      id: 'mcq-rad-5-1',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question: 'Which of the following iodinated contrast agents is an ionic monomer?',
      options: ['Iohexol', 'Iopamidol', 'Diatrizoate', 'Iodixanol'],
      correctIndex: 2,
      explanation:
        'Diatrizoate is an ionic monomeric contrast agent. Ionic monomers have high osmolality and an I:P ratio of 3:2.',
      pearl: 'Diatrizoate (Gastro-Graffin) = Ionic monomer = HOCM.',
    },
    {
      id: 'mcq-rad-5-2',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question: 'Which of the following is the ionic dimeric iodinated contrast agent?',
      options: ['Ioxaglate', 'Iodixanol', 'Iohexol', 'Iopromide'],
      correctIndex: 0,
      explanation:
        'Ioxaglate is the ionic dimeric contrast agent. It has low osmolality and an I:P ratio of 6:2.',
      pearl: 'Ioxaglate = Ionic dimer.',
    },
    {
      id: 'mcq-rad-5-3',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question: 'Which contrast agent is a non-ionic dimer with iso-osmolar properties?',
      options: ['Ioxaglate', 'Iodixanol', 'Diatrizoate', 'Ioversol'],
      correctIndex: 1,
      explanation:
        'Iodixanol is a non-ionic dimeric contrast agent. It is iso-osmolar and has an I:P ratio of 6:1.',
      pearl: 'Iodixanol = Non-ionic dimer = Iso-osmolar.',
    },
    {
      id: 'mcq-rad-5-4',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question: 'What is the iodine-to-particle ratio of ionic monomeric contrast media?',
      options: ['3:1', '6:1', '3:2', '6:2'],
      correctIndex: 2,
      explanation:
        'Ionic monomeric contrast agents have an I:P ratio of 3:2 and are classified as high-osmolality contrast media.',
      pearl: 'Ionic monomer = 3:2; Ionic dimer = 6:2.',
    },
    {
      id: 'mcq-rad-5-5',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question: 'Which of the following is a non-ionic monomeric contrast agent?',
      options: ['Ioxaglate', 'Diatrizoate', 'Iohexol', 'Iodixanol'],
      correctIndex: 2,
      explanation:
        'Iohexol is a non-ionic monomeric iodinated contrast agent with low osmolality and an I:P ratio of 3:1.',
      pearl: 'Iohexol is commonly used in CT scans.',
    },
    {
      id: 'mcq-rad-5-6',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question: 'Gadolinium-based MRI contrast agents are associated with which important complication in severe CKD?',
      options: [
        'Contrast-induced encephalopathy',
        'Nephrogenic Systemic Fibrosis',
        'Acute pancreatitis',
        'Pulmonary fibrosis',
      ],
      correctIndex: 1,
      explanation:
        'Gadolinium-based contrast agents are associated with Nephrogenic Systemic Fibrosis, particularly in patients with severe renal impairment.',
      pearl: 'Gadolinium + severe CKD = Nephrogenic Systemic Fibrosis risk.',
    },
    {
      id: 'mcq-rad-5-7',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question: 'Which of the following statements regarding SonoVue is correct?',
      options: [
        'It is a gadolinium-based MRI contrast agent.',
        'It contains SF6 micro-bubbles.',
        'It is contraindicated in all patients with renal failure.',
        'It is administered orally.',
      ],
      correctIndex: 1,
      explanation:
        'SonoVue is an ultrasound contrast agent containing sulfur hexafluoride (SF6) micro-bubbles.',
      pearl: 'SonoVue = SF6 micro-bubbles = Ultrasound contrast.',
    },
    {
      id: 'mcq-rad-5-8',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question: 'Which contrast medium is contraindicated in suspected gastrointestinal perforation?',
      options: ['Gadolinium', 'SonoVue', 'Barium sulfate', 'Iodixanol'],
      correctIndex: 2,
      explanation:
        'Barium sulfate is contraindicated in suspected gastrointestinal perforation because leakage into the peritoneal cavity can cause serious complications.',
      pearl: 'Suspected GI perforation → Avoid barium sulfate.',
    },
    {
      id: 'mcq-rad-5-9',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question: 'Which iodinated contrast agent is commonly used in CT scans?',
      options: ['Ioxaglate', 'Iohexol', 'Iodixanol', 'Diatrizoate'],
      correctIndex: 1,
      explanation:
        'Iohexol is a commonly used non-ionic, low-osmolality iodinated contrast agent in CT imaging.',
      pearl: 'Iohexol = Commonly used CT contrast agent.',
    },
    {
      id: 'mcq-rad-5-10',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question: 'In a polytrauma patient undergoing whole-body CT, which combination is correct?',
      options: [
        'NCCT chest and abdomen; CECT head and C-spine',
        'NCCT head and C-spine; CECT chest and abdomen',
        'NCCT head and abdomen; CECT C-spine and chest',
        'NCCT chest only; CECT head and abdomen',
      ],
      correctIndex: 1,
      explanation:
        'The described polytrauma whole-body CT protocol includes NCCT of the head and C-spine, followed by CECT of the chest and abdomen.',
      pearl: 'Polytrauma CT: NCCT Head + C-spine; CECT Chest + Abdomen.',
    }
  ]
};

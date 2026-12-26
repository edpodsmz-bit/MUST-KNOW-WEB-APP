export default {
  video: {
    id: 'vid-rad-10',
    title: 'Must-Know 10: GI Radiology – Bowel Obstruction & Volvulus',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'SBO vs LBO & Sigmoid vs Caecal Volvulus',
    exam: 'NEET PG • INI-CET • FMGE',
    duration: '02:00',
    uploadedAt: 'Today',
    isRecent: true,
    mustKnow: true,
    instructor: 'ED PODS Faculty',
    accentFrom: '#0891b2',
    accentTo: '#0f172a',
    embedUrl: 'https://www.instagram.com/reel/<REEL_ID>/',
    summary:
      'High-yield X-ray differentiation of small vs large bowel obstruction and sigmoid vs caecal volvulus, including key signs, risk factors, and management.',
    timestamps: [
      { time: '00:00', label: 'Intro' },
      { time: '00:25', label: 'SBO vs LBO' },
      { time: '01:05', label: 'Sigmoid vs Caecal Volvulus' },
      { time: '01:40', label: 'Quick Recap' },
    ],
    pearls: [
      'SBO shows central dilated loops (>3 cm), valvulae conniventes, and the step-ladder sign; LBO shows peripheral loops (>6 cm) with prominent haustra.',
      'Sigmoid volvulus is ahaustral with two loops (coffee bean / bent tube sign), while caecal volvulus shows haustra with one loop (C-sign).',
    ],
  },
  flashcards: [
    {
      id: 'fc-rad-img-10',
      exam: 'NEET PG',
      frontImage: './cards/RAD-10-B.png',
      backImage: './cards/RAD-10-F.png',
      question: '',
      answer: '',
      pearl: '',
    },
  ],
  mcqs: [
    {
      id: 'mcq-rad-10-1',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question:
        'What is the most common cause of small bowel obstruction (SBO)?',
      options: [
        'Colorectal cancer',
        'Adhesions due to previous surgery',
        'Volvulus',
        'Intussusception',
      ],
      correctIndex: 1,
      explanation:
        'Adhesions, particularly following previous abdominal surgery, are the most common cause of SBO.',
      pearl:
        'Always look for a history of prior abdominal surgery when suspecting SBO.',
    },
    {
      id: 'mcq-rad-10-2',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question:
        'Which of the following findings is characteristic of small bowel obstruction on abdominal X-ray?',
      options: [
        'Peripheral dilated loops with haustra',
        'Central dilated loops with valvulae conniventes',
        'Diameter greater than 6 cm',
        'Prominent haustral markings',
      ],
      correctIndex: 1,
      explanation:
        'SBO typically shows central distribution, diameter greater than 3 cm, and prominent valvulae conniventes.',
      pearl:
        'SBO follows the 3-6-9 rule: small bowel is considered dilated when >3 cm.',
    },
    {
      id: 'mcq-rad-10-3',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question:
        'A patient has abdominal distension and vomiting. Abdominal X-ray shows peripheral dilated bowel loops with prominent haustral markings. The most likely diagnosis is:',
      options: [
        'Small bowel obstruction',
        'Large bowel obstruction',
        'Sigmoid volvulus',
        'Caecal volvulus',
      ],
      correctIndex: 1,
      explanation:
        'LBO shows peripheral distribution and prominent haustra. Its diameter is greater than 6 cm.',
      pearl:
        'Large bowel sits peripherally like a picture frame and shows incomplete haustral folds.',
    },
    {
      id: 'mcq-rad-10-4',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question:
        'Which of the following is correctly matched with small bowel obstruction?',
      options: [
        'Diameter greater than 6 cm',
        'Haustra prominently visible',
        'Step-ladder sign',
        'Peripheral distribution',
      ],
      correctIndex: 2,
      explanation:
        'The step-ladder sign is associated with SBO. Valvulae conniventes are prominent, while haustra are absent.',
      pearl:
        'Central, stacked loops of SBO create the classic step-ladder appearance.',
    },
    {
      id: 'mcq-rad-10-5',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question:
        'Which abdominal X-ray position is particularly useful for demonstrating air-fluid levels?',
      options: [
        'Supine view',
        'Erect view',
        'Prone view',
        'Lateral decubitus view',
      ],
      correctIndex: 1,
      explanation:
        'Both supine and erect views are used, but the erect view better demonstrates air-fluid levels.',
      pearl:
        'Gravity separates air and fluid horizontally on an erect abdominal X-ray.',
    },
    {
      id: 'mcq-rad-10-6',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question:
        'An elderly patient with chronic constipation presents with abdominal distension. X-ray shows two dilated ahaustral loops with a coffee bean appearance. What is the most likely diagnosis?',
      options: [
        'Caecal volvulus',
        'Sigmoid volvulus',
        'Small bowel obstruction',
        'Large bowel malignancy',
      ],
      correctIndex: 1,
      explanation:
        'Sigmoid volvulus is associated with elderly patients and constipation. Its characteristic appearance is the coffee bean or bent tube appearance.',
      pearl:
        'Two ahaustral loops arising from the pelvis form the classic coffee bean sign.',
    },
    {
      id: 'mcq-rad-10-7',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question: 'Which of the following is characteristic of sigmoid volvulus?',
      options: [
        'Haustra present with one loop',
        'Ahaustral appearance with two loops',
        'C-sign with one loop',
        'Peripheral dilatation greater than 6 cm',
      ],
      correctIndex: 1,
      explanation:
        'Sigmoid volvulus is classically associated with an ahaustral appearance, two loops, and the coffee bean sign.',
      pearl: 'Remember Sigmoid = 2 loops, ahaustral, coffee bean sign.',
    },
    {
      id: 'mcq-rad-10-8',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question:
        'Which of the following is the characteristic radiological finding of caecal volvulus?',
      options: [
        'Coffee bean sign',
        'Bent tube appearance',
        'C-sign',
        'Step-ladder sign',
      ],
      correctIndex: 2,
      explanation:
        'Caecal volvulus shows haustra, typically one dilated loop, and a C-sign.',
      pearl: 'Remember Caecal = C-sign, 1 loop, haustra present.',
    },
    {
      id: 'mcq-rad-10-9',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question:
        'Which of the following is correctly matched regarding volvulus management?',
      options: [
        'Sigmoid volvulus – Surgery in all cases',
        'Caecal volvulus – Endoscopic detorsion',
        'Sigmoid volvulus – Flatus tube / Endoscopic detorsion',
        'Caecal volvulus – Conservative management',
      ],
      correctIndex: 2,
      explanation:
        'Flatus tube or endoscopic detorsion is used for sigmoid volvulus, whereas caecal volvulus typically requires surgery.',
      pearl:
        'Uncomplicated sigmoid volvulus is decompressed endoscopically; caecal volvulus is surgical.',
    },
    {
      id: 'mcq-rad-10-10',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question: 'Which of the following is correctly matched?',
      options: [
        'Sigmoid volvulus – Pregnancy',
        'Caecal volvulus – Elderly with constipation',
        'Sigmoid volvulus – Elderly with constipation',
        'Caecal volvulus – Coffee bean sign',
      ],
      correctIndex: 2,
      explanation:
        'Sigmoid volvulus is classically associated with elderly patients and chronic constipation, while caecal volvulus is associated with pregnancy.',
      pearl:
        'Match the demographics: elderly/constipated for sigmoid, younger/pregnancy for caecal.',
    },
  ],
};

export default {
  video: {
    id: 'vid-rad-8',
    title: 'Must-Know 8 GI RADIOLOGY UNIFIED PART 2',
    subject: 'Radiodiagnosis (Radiology)',
    topic: 'Intussusception, Congenital Diaphragmatic Hernia & Hiatal Hernia',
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
      'High-yield GI radiology revision covering intussusception signs and enema treatment, congenital diaphragmatic hernia types and management, and sliding versus rolling hiatal hernia.',
    timestamps: [
      { time: '00:00', label: 'Introduction' },
      { time: '00:07', label: 'Intussusception' },
      { time: '00:38', label: 'Congenital Diaphragmatic Hernia' },
      { time: '01:10', label: 'Hiatal Hernia' },
      { time: '01:27', label: 'Quick MCQ' },
      { time: '01:45', label: 'Active Recall' },
    ],
    pearls: [
      'Intussusception commonly presents at 6–8 months with red currant jelly stools; ileo-colic is the most common type.',
      'Target, donut, sandwich and pseudokidney signs are associated with intussusception on USG.',
      'Coiled spring sign is seen on contrast enema in intussusception.',
      'Barium and air enemas are diagnostic and therapeutic; saline enema is ultrasound guided.',
      "Meckel's diverticulum is the only true diverticulum.",
      'Bochdalek hernia is the most common type of congenital diaphragmatic hernia.',
      'Morgagni hernia is anterior and usually right-sided.',
      'Pulmonary hypoplasia is the most important prognostic factor in congenital diaphragmatic hernia.',
      'Endotracheal intubation and nasogastric tube insertion are initial management steps in CDH; avoid bag-mask ventilation.',
      'Sliding hiatal hernia is the most common type; rolling hernia shows upward displacement of the fundus with a normal GE junction.',
      'Retrocardiac air-fluid level is a characteristic chest X-ray finding in hiatal hernia.',
    ],
  },

  flashcards: [
    {
      id: 'fc-rad-img-8',
      exam: 'NEET PG',
      frontImage: './cards/RAD-8-F.png',
      backImage: './cards/RAD-8-B.png',
      question:
        'Identify the three GI radiology conditions and recall their characteristic imaging findings.',
      answer:
        'Intussusception: Target sign on USG and coiled spring sign on contrast enema. CDH: Bowel loops in the thorax. Hiatal hernia: Retrocardiac air-fluid level.',
      pearl:
        'Target sign → Intussusception; Coiled spring → Contrast enema; Retrocardiac air-fluid level → Hiatal hernia.',
    },
  ],

  mcqs: [
    {
      id: 'mcq-rad-8-1',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question:
        'A 7-month-old infant presents with red currant jelly stools. What is the most common type of intussusception?',
      options: ['Jejuno-jejunal', 'Ileo-colic', 'Colo-colic', 'Ileo-ileal'],
      correctIndex: 1,
      explanation:
        'Ileo-colic intussusception is the most common type and typically occurs in infants around 6–8 months of age.',
      pearl: 'Most common intussusception → Ileo-colic.',
    },
    {
      id: 'mcq-rad-8-2',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question:
        'Which of the following is the characteristic ultrasonographic finding in intussusception?',
      options: [
        'Coiled spring sign',
        'Target sign',
        'String sign',
        'Bird beak sign',
      ],
      correctIndex: 1,
      explanation:
        'The target or donut sign is a characteristic transverse ultrasound appearance of intussusception.',
      pearl: 'Intussusception on USG → Target sign.',
    },
    {
      id: 'mcq-rad-8-3',
      exam: 'INI-CET',
      difficulty: 'High-Yield',
      question:
        'Which radiological sign is classically associated with intussusception on contrast enema?',
      options: [
        'Double bubble sign',
        'Coiled spring sign',
        'Coffee bean sign',
        'String of pearls sign',
      ],
      correctIndex: 1,
      explanation:
        'The coiled spring sign is classically demonstrated on contrast enema in intussusception.',
      pearl: 'Coiled spring sign → Intussusception on contrast enema.',
    },
    {
      id: 'mcq-rad-8-4',
      exam: 'FMGE',
      difficulty: 'High-Yield',
      question:
        'Which of the following is a diagnostic and therapeutic modality for intussusception?',
      options: [
        'Barium enema',
        'Plain abdominal X-ray alone',
        'CT brain',
        'MRI spine',
      ],
      correctIndex: 0,
      explanation:
        'Barium enema is described as both diagnostic and therapeutic in intussusception. Air enema is another diagnostic and therapeutic option.',
      pearl: 'Barium enema → Dx + Rx.',
    },
    {
      id: 'mcq-rad-8-5',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question:
        'Which is the most common type of congenital diaphragmatic hernia?',
      options: [
        'Morgagni hernia',
        'Bochdalek hernia',
        'Sliding hiatal hernia',
        'Rolling hiatal hernia',
      ],
      correctIndex: 1,
      explanation:
        'Bochdalek hernia is the most common type of congenital diaphragmatic hernia. It is usually posterolateral and left-sided.',
      pearl: 'Most common CDH → Bochdalek.',
    },
    {
      id: 'mcq-rad-8-6',
      exam: 'INI-CET',
      difficulty: 'High-Yield',
      question:
        'What is the most important prognostic factor in congenital diaphragmatic hernia?',
      options: [
        'Neonatal respiratory rate',
        'Pulmonary hypoplasia',
        'Presence of hiatal hernia',
        'Age at weaning',
      ],
      correctIndex: 1,
      explanation:
        'Pulmonary hypoplasia is the most important prognostic factor in congenital diaphragmatic hernia.',
      pearl: 'CDH prognosis → Pulmonary hypoplasia.',
    },
    {
      id: 'mcq-rad-8-7',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question:
        'Which of the following should be avoided during initial management of congenital diaphragmatic hernia?',
      options: [
        'Endotracheal intubation',
        'Nasogastric tube insertion',
        'Bag-mask ventilation',
        'Surgical repair',
      ],
      correctIndex: 2,
      explanation:
        'Bag-mask ventilation is contraindicated in CDH because it may distend the intrathoracic bowel and worsen respiratory compromise.',
      pearl: 'CDH → Avoid BMV.',
    },
    {
      id: 'mcq-rad-8-8',
      exam: 'FMGE',
      difficulty: 'High-Yield',
      question: 'Which is the most common type of hiatal hernia?',
      options: [
        'Rolling (paraesophageal)',
        'Sliding',
        'Morgagni',
        'Bochdalek',
      ],
      correctIndex: 1,
      explanation:
        'Sliding hiatal hernia is the most common type and involves upward displacement of the gastroesophageal junction.',
      pearl: 'Most common hiatal hernia → Sliding.',
    },
    {
      id: 'mcq-rad-8-9',
      exam: 'INI-CET',
      difficulty: 'High-Yield',
      question:
        'In rolling (paraesophageal) hiatal hernia, which part of the stomach moves above the diaphragm while the GE junction remains normal?',
      options: ['Antrum', 'Pylorus', 'Fundus', 'Duodenum'],
      correctIndex: 2,
      explanation:
        'In rolling hiatal hernia, the fundus moves above the diaphragm while the gastroesophageal junction remains in its normal position.',
      pearl: 'Rolling hernia → Fundus moves up; GE junction remains normal.',
    },
    {
      id: 'mcq-rad-8-10',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question:
        'Which chest X-ray finding is classically associated with hiatal hernia?',
      options: [
        'Air crescent sign',
        'Retrocardiac air-fluid level',
        'Deep sulcus sign',
        'Continuous diaphragm sign',
      ],
      correctIndex: 1,
      explanation:
        'A retrocardiac air-fluid level is a characteristic radiological finding associated with hiatal hernia.',
      pearl: 'Hiatal hernia → Retrocardiac air-fluid level.',
    },
  ],
};

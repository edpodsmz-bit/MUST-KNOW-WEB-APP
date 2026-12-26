export default {
  video: {
    id: 'vid-rad-9',
    title: 'Must-Know 9 GI RADIOLOGY – UNIFIED PART 3',
    subject: 'Radiodiagnosis (Radiology)',
    topic:
      'Congenital GI Obstruction, Midgut Volvulus, Pneumoperitoneum & NEC',
    exam: 'NEET PG • INI-CET • FMGE',
    duration: '02:00',
    uploadedAt: 'Today',
    isRecent: true,
    mustKnow: true,
    instructor: 'ED PODS Faculty',
    accentFrom: '#0891b2',
    accentTo: '#0f172a',
    embedUrl:
      'https://www.instagram.com/reel/DhW75m9ofwL/?utm_source=ig_web_copy_link&avpt=MzRlODBiNWFlZA==',
    summary:
      'High-yield GI radiology revision covering pyloric stenosis, duodenal and jejunal atresia, midgut volvulus, pneumoperitoneum and necrotizing enterocolitis with their characteristic imaging signs.',
    timestamps: [
      { time: '00:00', label: 'Introduction' },
      { time: '00:05', label: 'Pyloric Stenosis' },
      { time: '00:22', label: 'Duodenal & Jejunal Atresia' },
      { time: '00:39', label: 'Midgut Volvulus' },
      { time: '00:53', label: 'Pneumoperitoneum' },
      { time: '01:10', label: 'Necrotizing Enterocolitis' },
      { time: '01:23', label: 'Quick MCQ' },
      { time: '01:35', label: 'Active Recall' },
    ],
    pearls: [
      'Congenital hypertrophic pyloric stenosis: USG is the investigation of choice; pyloric length >16 mm and muscle thickness >4 mm.',
      'Projectile non-bilious vomiting is characteristic of hypertrophic pyloric stenosis.',
      "Duodenal atresia: Double Bubble Sign; associated with Down's Syndrome.",
      'Jejunal atresia: Triple Bubble Sign.',
      'Midgut volvulus: Cork-Screw Sign on upper GI Gastrograffin study and Whirlpool Sign on CT.',
      'Treatment of midgut volvulus with malrotation: Ladd Procedure.',
      'Pneumoperitoneum: Air under diaphragm on erect PA chest X-ray.',
      'Left lateral decubitus X-ray is used when the patient is too sick to stand.',
      'Barium is contraindicated in suspected perforation.',
      'Necrotizing enterocolitis Stage 3b: Pneumoperitoneum with Football Sign on supine X-ray.',
    ],
  },
  flashcards: [
    {
      id: 'fc-rad-img-9',
      exam: 'NEET PG',
      frontImage: './cards/RAD-9-B.png',
      backImage: './cards/RAD-9-F.png',
      question:
        'Recall the imaging signs of pyloric stenosis, duodenal & jejunal atresia, midgut volvulus, pneumoperitoneum and NEC.',
      answer:
        "Pyloric stenosis: length >16 mm, thickness >4 mm. Duodenal atresia: Double Bubble (Down's). Jejunal atresia: Triple Bubble. Midgut volvulus: Cork-Screw (UGI) / Whirlpool (CT). Pneumoperitoneum: air under diaphragm (Left Lateral Decubitus if too sick). NEC Stage 3b: Football Sign.",
      pearl:
        'Barium is contraindicated in perforation; Ladd Procedure for midgut volvulus.',
    },
  ],
  mcqs: [
    {
      id: 'mcq-rad-9-1',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question:
        'An infant presents with projectile non-bilious vomiting. Ultrasound shows pyloric length of 18 mm and muscle thickness of 5 mm. What is the most likely diagnosis?',
      options: [
        'Duodenal atresia',
        'Congenital hypertrophic pyloric stenosis',
        'Jejunal atresia',
        'Midgut volvulus',
      ],
      correctIndex: 1,
      explanation:
        'Projectile non-bilious vomiting with pyloric length >16 mm and muscle thickness >4 mm suggests congenital hypertrophic pyloric stenosis.',
      pearl: 'USG is the investigation of choice.',
    },
    {
      id: 'mcq-rad-9-2',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question:
        'A neonate presents with bilious vomiting. Abdominal X-ray shows the Double Bubble Sign. Which association is classically seen?',
      options: [
        'Turner Syndrome',
        "Down's Syndrome",
        'Marfan Syndrome',
        'Noonan Syndrome',
      ],
      correctIndex: 1,
      explanation:
        "Duodenal atresia produces the Double Bubble Sign and is associated with Down's Syndrome.",
      pearl: 'Double Bubble = Duodenal atresia.',
    },
    {
      id: 'mcq-rad-9-3',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question:
        'Triple Bubble Sign on neonatal abdominal X-ray is suggestive of:',
      options: [
        'Pyloric stenosis',
        'Duodenal atresia',
        'Jejunal atresia',
        'Midgut volvulus',
      ],
      correctIndex: 2,
      explanation:
        'Jejunal atresia classically produces the Triple Bubble Sign.',
      pearl: 'Three bubbles = Jejunal atresia.',
    },
    {
      id: 'mcq-rad-9-4',
      exam: 'INI-CET',
      difficulty: 'High-Yield',
      question:
        'A neonate with bilious vomiting has a Cork-Screw Sign on upper GI Gastrograffin study. What is the likely diagnosis?',
      options: [
        'Midgut volvulus with malrotation',
        'Pyloric stenosis',
        'Duodenal atresia',
        'Necrotizing enterocolitis',
      ],
      correctIndex: 0,
      explanation:
        'The Cork-Screw Sign on upper GI contrast study is characteristic of midgut volvulus with malrotation.',
      pearl: 'CT shows the Whirlpool Sign.',
    },
    {
      id: 'mcq-rad-9-5',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question: 'Which is the treatment for midgut volvulus with malrotation?',
      options: [
        'Pyloromyotomy',
        'Ladd Procedure',
        'Exploratory thoracotomy',
        'Appendicectomy',
      ],
      correctIndex: 1,
      explanation:
        'The treatment of midgut volvulus with malrotation is the Ladd Procedure.',
      pearl: 'Cork-Screw on upper GI; Whirlpool on CT.',
    },
    {
      id: 'mcq-rad-9-6',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question:
        'A patient with abdominal pain, guarding and rigidity is suspected to have pneumoperitoneum. Which X-ray finding supports the diagnosis?',
      options: [
        'Air-fluid level in stomach',
        'Air under diaphragm',
        'Double Bubble Sign',
        'Football Sign',
      ],
      correctIndex: 1,
      explanation:
        'Free air beneath the diaphragm on erect PA chest X-ray suggests pneumoperitoneum.',
      pearl: 'Look for air under the diaphragm.',
    },
    {
      id: 'mcq-rad-9-7',
      exam: 'INI-CET',
      difficulty: 'High-Yield',
      question:
        'A patient suspected of pneumoperitoneum is too sick to stand for an erect chest X-ray. Which position is useful?',
      options: [
        'Prone position',
        'Left Lateral Decubitus',
        'Trendelenburg position',
        'Right lateral decubitus',
      ],
      correctIndex: 1,
      explanation:
        'Left Lateral Decubitus X-ray is used when the patient is too sick to stand.',
      pearl: 'Alternative positioning: Left Lateral Decubitus.',
    },
    {
      id: 'mcq-rad-9-8',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question:
        'Which contrast agent is contraindicated in cases of suspected GI perforation?',
      options: ['Gastrograffin', 'Barium', 'Oral contrast', 'Water'],
      correctIndex: 1,
      explanation: 'Barium is contraindicated in cases of perforation.',
      pearl: 'Remember the barium contraindication.',
    },
    {
      id: 'mcq-rad-9-9',
      exam: 'NEET PG',
      difficulty: 'High-Yield',
      question:
        'A neonate with necrotizing enterocolitis has Stage 3b disease. Which radiological sign is associated with pneumoperitoneum?',
      options: [
        'Whirlpool Sign',
        'Cork-Screw Sign',
        'Football Sign',
        'Single Bubble Sign',
      ],
      correctIndex: 2,
      explanation:
        'Stage 3b necrotizing enterocolitis is associated with pneumoperitoneum, producing the Football Sign on supine X-ray.',
      pearl: 'NEC Stage 3b = Pneumoperitoneum = Football Sign.',
    },
    {
      id: 'mcq-rad-9-10',
      exam: 'FMGE',
      difficulty: 'High-Yield',
      question:
        'Which investigation is identified as the most sensitive for detecting perforation in this GI radiology revision?',
      options: [
        'Plain abdominal X-ray',
        'Ultrasound',
        'CECT + oral contrast',
        'MRI abdomen',
      ],
      correctIndex: 2,
      explanation:
        'CECT + oral contrast is identified as the most sensitive investigation in the supplied revision material.',
      pearl: 'Barium is contraindicated in perforation.',
    },
  ],
};

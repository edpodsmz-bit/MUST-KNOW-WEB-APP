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

// Single-block format: add each new video + its flashcard(s) + its MCQs together inside LESSONS.
export const LESSONS = [
  {
    "video": {
      "id": "vid-rad-1",
      "title": "Must-Know 1 RADIOLOGY BASICS",
      "subject": "Radiodiagnosis (Radiology)",
      "topic": "Imaging Terminologies, Radiation Classification & Radiation Doses",
      "exam": "NEET PG • INI-CET • FMGE",
      "duration": "01:41",
      "uploadedAt": "Today",
      "isRecent": true,
      "mustKnow": true,
      "instructor": "ED PODS Faculty",
      "accentFrom": "#0891b2",
      "accentTo": "#0f172a",
      "embedUrl": "https://www.instagram.com/reel/DhMbbWdIKtI/?utm_source=ig_web_copy_link&evlk=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      "summary": "Three high-yield radiology tables covering imaging terminologies, ionising versus non-ionising radiation, and radiation doses of common investigations.",
      "timestamps": [
        {
          "time": "00:00",
          "label": "Introduction – Three Must-Know Tables"
        },
        {
          "time": "00:15",
          "label": "Imaging Terminologies"
        },
        {
          "time": "00:38",
          "label": "Ionising vs Non-Ionising Radiation"
        },
        {
          "time": "01:00",
          "label": "Radiation Doses"
        },
        {
          "time": "01:25",
          "label": "Active Recall Challenge"
        }
      ],
      "pearls": [
        "X-ray: Lucent / Opaque; CT: Hypodense / Hyperdense.",
        "MRI: Hypointense / Hyperintense; USG: Hypoechoic / Hyperechoic.",
        "USG and MRI use non-ionising radiation.",
        "Remember the CT dose sequence: Head – 2, Chest – 5, Abdomen – 10 mSv.",
        "Test yourself by recalling all three tables without looking at the answers."
      ]
    },
    "flashcards": [
      {
        "id": "fc-rad-img-1",
        "topic": "RADIOLOGY BASICS",
        "exam": "NEET PG",
        "frontImage": "./cards/RAD-1-B.png",
        "backImage": "./cards/RAD-1-F.png",
        "question": "",
        "answer": "",
        "pearl": ""
      }
    ],
    "mcqs": [
      {
        "id": "mcq-rad-1-1",
        "topic": "Must Know 1 – RADIOLOGY BASICS",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "The term used to describe a black appearance on a CT scan is:",
        "options": [
          "Hyperechoic",
          "Hypodense",
          "Hypointense",
          "Radiolucent"
        ],
        "correctIndex": 1,
        "explanation": "On CT, low-attenuation areas appear dark and are described as hypodense, while high-attenuation areas appear bright and are described as hyperdense.",
        "pearl": "CT: Hypodense = Dark; Hyperdense = Bright."
      },
      {
        "id": "mcq-rad-1-2",
        "topic": "Must Know 1 – RADIOLOGY BASICS",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "A bright appearance on MRI is described as:",
        "options": [
          "Hypointense",
          "Hypoechoic",
          "Hyperintense",
          "Hyperdense"
        ],
        "correctIndex": 2,
        "explanation": "MRI uses signal intensity terminology. Bright areas are described as hyperintense, whereas dark areas are hypointense.",
        "pearl": "MRI: Hypointense = Dark; Hyperintense = Bright."
      },
      {
        "id": "mcq-rad-1-3",
        "topic": "Must Know 1 – RADIOLOGY BASICS",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "The correct terminology for a black appearance on ultrasonography is:",
        "options": [
          "Hypodense",
          "Anechoic",
          "Hypointense",
          "Lucent"
        ],
        "correctIndex": 1,
        "explanation": "Anechoic structures produce no internal echoes and appear black on ultrasonography. Hypoechoic structures are relatively dark compared with surrounding tissues.",
        "pearl": "USG: Anechoic = Black; Hyperechoic = Bright."
      },
      {
        "id": "mcq-rad-1-4",
        "topic": "Must Know 1 – RADIOLOGY BASICS",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "Which of the following imaging modalities uses non-ionising radiation?",
        "options": [
          "CT scan",
          "Mammography",
          "MRI",
          "DEXA scan"
        ],
        "correctIndex": 2,
        "explanation": "MRI uses magnetic fields and radiofrequency pulses rather than ionising radiation. Ultrasonography also uses non-ionising energy.",
        "pearl": "Non-ionising imaging: MRI and USG."
      },
      {
        "id": "mcq-rad-1-5",
        "topic": "Must Know 1 – RADIOLOGY BASICS",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "Which of the following is an X-ray-based imaging investigation?",
        "options": [
          "MRI",
          "Ultrasonography",
          "SPECT",
          "Mammography"
        ],
        "correctIndex": 3,
        "explanation": "Mammography uses X-rays and therefore involves ionising radiation.",
        "pearl": "Mammography = X-ray-based imaging."
      },
      {
        "id": "mcq-rad-1-6",
        "topic": "Must Know 1 – RADIOLOGY BASICS",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "Which of the following is associated with gamma-ray-based nuclear medicine imaging?",
        "options": [
          "CT scan",
          "SPECT",
          "MRI",
          "Mammography"
        ],
        "correctIndex": 1,
        "explanation": "SPECT uses gamma photons emitted by administered radiopharmaceuticals to generate tomographic images.",
        "pearl": "SPECT = Single Photon Emission Computed Tomography."
      },
      {
        "id": "mcq-rad-1-7",
        "topic": "Must Know 1 – RADIOLOGY BASICS",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "What is the approximate effective radiation dose of a CT head?",
        "options": [
          "0.02 mSv",
          "0.07 mSv",
          "2 mSv",
          "10 mSv"
        ],
        "correctIndex": 2,
        "explanation": "A typical CT head examination has an approximate effective radiation dose of 2 mSv, although the actual dose varies by protocol.",
        "pearl": "CT Head ≈ 2 mSv."
      },
      {
        "id": "mcq-rad-1-8",
        "topic": "Must Know 1 – RADIOLOGY BASICS",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "Which is the correct approximate radiation dose sequence for CT head, CT chest and CT abdomen, respectively?",
        "options": [
          "2, 5, 10 mSv",
          "5, 2, 10 mSv",
          "2, 10, 5 mSv",
          "1, 5, 15 mSv"
        ],
        "correctIndex": 0,
        "explanation": "Approximate effective doses are CT head 2 mSv, CT chest 5 mSv and CT abdomen 10 mSv. Actual doses vary with scanning protocol.",
        "pearl": "Remember: Head – 2, Chest – 5, Abdomen – 10 mSv."
      },
      {
        "id": "mcq-rad-1-9",
        "topic": "Must Know 1 – RADIOLOGY BASICS",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "What is the approximate effective radiation dose of a chest X-ray?",
        "options": [
          "0.02 mSv",
          "0.5 mSv",
          "1 mSv",
          "2 mSv"
        ],
        "correctIndex": 0,
        "explanation": "A standard chest X-ray has an approximate effective radiation dose of 0.02 mSv.",
        "pearl": "Chest X-ray ≈ 0.02 mSv."
      },
      {
        "id": "mcq-rad-1-10",
        "topic": "Must Know 1 – RADIOLOGY BASICS",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "Which investigation has an approximate effective radiation dose of 10–12 mSv?",
        "options": [
          "CT head",
          "Mammography",
          "PET scan",
          "IVP"
        ],
        "correctIndex": 2,
        "explanation": "A PET examination may have an approximate effective dose of 10–12 mSv, depending on the radiopharmaceutical and protocol.",
        "pearl": "PET scan ≈ 10–12 mSv (protocol dependent)."
      }
    ]
  },
  {
    "video": {
      "id": "vid-rad-2",
      "title": "Must-Know 2 CT BASICS",
      "subject": "Radiodiagnosis (Radiology)",
      "topic": "CT Types / Hounsfield Units / Investigation of Choice",
      "exam": "NEET PG",
      "duration": "02:00",
      "uploadedAt": "Today",
      "isRecent": true,
      "mustKnow": true,
      "instructor": "ED PODS Faculty",
      "accentFrom": "#0891b2",
      "accentTo": "#0f172a",
      "embedUrl": "https://www.instagram.com/reel/DhNxVBnSwp_/?utm_source=ig_web_copy_link&fqnt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      "summary": "Rapid revision of NCCT, CECT, HRCT, Hounsfield units and high-yield CT investigations of choice.",
      "timestamps": [
        {
          "time": "00:00",
          "label": "Types of CT – NCCT, CECT & HRCT"
        },
        {
          "time": "00:34",
          "label": "Hounsfield Units (HU)"
        },
        {
          "time": "01:00",
          "label": "CT – Investigation of Choice"
        },
        {
          "time": "01:40",
          "label": "Quick Memory Check"
        }
      ],
      "pearls": [
        "NCCT is the investigation of choice for acute intracranial haemorrhage.",
        "CECT uses intravenous iodinated contrast.",
        "HRCT provides detailed evaluation of lung parenchyma.",
        "Water = 0 HU; Air = -1000 HU.",
        "Acute blood = 60–90 HU.",
        "Periventricular calcification – CMV.",
        "Parenchymal calcification – Toxoplasmosis.",
        "Gallstones – USG is the investigation of choice.",
        "Metallic foreign body – Initial X-ray; IOC: NCCT; MRI contraindicated."
      ]
    },
    "flashcards": [
      {
        "id": "fc-rad-img-2",
        "topic": "CT BASICS",
        "exam": "NEET PG",
        "frontImage": "./cards/RAD-2-B.png",
        "backImage": "./cards/RAD-2-F.png",
        "question": "",
        "answer": "",
        "pearl": ""
      }
    ],
    "mcqs": [
      {
        "id": "mcq-rad-2-1",
        "topic": "Must-Know 2 CT BASICS",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "Which CT technique is performed without intravenous contrast?",
        "options": [
          "NCCT",
          "CECT",
          "HRCT",
          "CT Angiography"
        ],
        "correctIndex": 0,
        "explanation": "NCCT (Non-Contrast CT) is performed without intravenous contrast administration.",
        "pearl": "NCCT = No IV contrast."
      },
      {
        "id": "mcq-rad-2-2",
        "topic": "Must-Know 2 CT BASICS",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "Which contrast agent is commonly administered intravenously during CECT?",
        "options": [
          "Barium sulphate",
          "Iodinated contrast",
          "Gadolinium",
          "Air"
        ],
        "correctIndex": 1,
        "explanation": "CECT (Contrast-Enhanced CT) commonly uses intravenous iodinated contrast to enhance visualization of vascular and soft tissue structures.",
        "pearl": "CECT = IV iodinated contrast."
      },
      {
        "id": "mcq-rad-2-3",
        "topic": "Must-Know 2 CT BASICS",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "Which CT technique provides detailed evaluation of lung parenchyma?",
        "options": [
          "NCCT brain",
          "CECT abdomen",
          "HRCT chest",
          "CT urography"
        ],
        "correctIndex": 2,
        "explanation": "HRCT (High-Resolution CT) provides detailed visualization of lung parenchyma, particularly the interstitial structures and small airways.",
        "pearl": "HRCT = Detailed lung parenchymal imaging."
      },
      {
        "id": "mcq-rad-2-4",
        "topic": "Must-Know 2 CT BASICS",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "What is the Hounsfield Unit (HU) value of water?",
        "options": [
          "-1000",
          "-100",
          "0",
          "+1000"
        ],
        "correctIndex": 2,
        "explanation": "Water is assigned a reference attenuation value of 0 HU on CT.",
        "pearl": "Water = 0 HU; Air = -1000 HU."
      },
      {
        "id": "mcq-rad-2-5",
        "topic": "Must-Know 2 CT BASICS",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "What is the approximate HU range of acute blood on a non-contrast CT scan?",
        "options": [
          "0–10 HU",
          "20–30 HU",
          "60–90 HU",
          "100–300 HU"
        ],
        "correctIndex": 2,
        "explanation": "Acute blood commonly appears hyperattenuating, with an approximate attenuation of 60–90 HU. The value can vary with haematocrit and other factors.",
        "pearl": "Acute blood ≈ 60–90 HU."
      },
      {
        "id": "mcq-rad-2-6",
        "topic": "Must-Know 2 CT BASICS",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "Periventricular intracranial calcification is classically associated with which congenital infection?",
        "options": [
          "Toxoplasmosis",
          "Cytomegalovirus (CMV)",
          "Tuberculosis",
          "Neurocysticercosis"
        ],
        "correctIndex": 1,
        "explanation": "Congenital CMV infection is classically associated with periventricular intracranial calcifications.",
        "pearl": "Periventricular calcification = CMV."
      },
      {
        "id": "mcq-rad-2-7",
        "topic": "Must-Know 2 CT BASICS",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "Diffuse intracranial parenchymal calcifications are classically associated with:",
        "options": [
          "CMV",
          "Toxoplasmosis",
          "Rubella",
          "Syphilis"
        ],
        "correctIndex": 1,
        "explanation": "Congenital toxoplasmosis is classically associated with diffuse or scattered intracranial parenchymal calcifications.",
        "pearl": "Diffuse parenchymal calcification = Toxoplasmosis."
      },
      {
        "id": "mcq-rad-2-8",
        "topic": "Must-Know 2 CT BASICS",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "What is the first-line imaging investigation for suspected gallstones?",
        "options": [
          "NCCT abdomen",
          "CECT abdomen",
          "Ultrasonography",
          "MRI brain"
        ],
        "correctIndex": 2,
        "explanation": "Ultrasonography is the first-line imaging investigation for suspected gallstones.",
        "pearl": "Gallstones = USG."
      },
      {
        "id": "mcq-rad-2-9",
        "topic": "Must-Know 2 CT BASICS",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "Which imaging modality is generally preferred initially for a suspected radiopaque metallic foreign body?",
        "options": [
          "MRI",
          "X-ray",
          "HRCT",
          "CECT"
        ],
        "correctIndex": 1,
        "explanation": "Plain X-ray is generally the initial investigation for a suspected radiopaque metallic foreign body. CT may be required for further localization or evaluation.",
        "pearl": "Metallic foreign body = Initial X-ray."
      },
      {
        "id": "mcq-rad-2-10",
        "topic": "Must-Know 2 CT BASICS",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "Which is the preferred initial imaging investigation for acute intracranial haemorrhage following head trauma?",
        "options": [
          "CECT brain",
          "MRI brain",
          "NCCT brain",
          "HRCT brain"
        ],
        "correctIndex": 2,
        "explanation": "NCCT brain is the preferred initial imaging investigation in acute head trauma for detecting acute intracranial haemorrhage.",
        "pearl": "Acute head trauma with suspected haemorrhage = NCCT brain."
      }
    ]
  },
  {
    "video": {
      "id": "vid-rad-3",
      "title": "Must know -3 MRI Sequences & Investigation of Choice",
      "subject": "Radiodiagnosis (Radiology)",
      "topic": "MRI – T1, T2, FLAIR, STIR, SWI, DWI, ADC & DTI",
      "exam": "NEET PG",
      "duration": "01:33",
      "uploadedAt": "Today",
      "isRecent": true,
      "mustKnow": true,
      "instructor": "ED PODS Faculty",
      "accentFrom": "#0891b2",
      "accentTo": "#0f172a",
      "embedUrl": "https://www.instagram.com/reel/DhPNrwXs9Bj/?utm_source=ig_web_copy_link&dmpr=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      "summary": "Master MRI signal characteristics, important MRI sequences and high-yield investigation-of-choice associations.",
      "timestamps": [
        {
          "time": "00:00",
          "label": "T1 vs T2 vs FLAIR"
        },
        {
          "time": "00:20",
          "label": "STIR & SWI sequences"
        },
        {
          "time": "00:40",
          "label": "DWI, ADC & diffusion restriction"
        },
        {
          "time": "01:00",
          "label": "DTI – White matter tracts"
        },
        {
          "time": "01:15",
          "label": "MRI – Investigation of Choice"
        }
      ],
      "pearls": [
        "T1: Fat bright, fluid dark.",
        "T2: Fluid bright, white matter relatively dark.",
        "FLAIR: T2-weighted image with CSF suppression.",
        "STIR: Fat suppression – detects bone marrow edema.",
        "SWI: Sensitive to blood products – important in diffuse axonal injury.",
        "DWI bright + ADC dark = true diffusion restriction.",
        "Acute ischemic stroke: DWI and ADC are key sequences.",
        "DTI: Demonstrates white matter fibre tracts.",
        "MRI is preferred for evaluating ligaments, cartilage and soft tissues."
      ]
    },
    "flashcards": [
      {
        "id": "fc-rad-img-3",
        "topic": "MRI BASICS",
        "exam": "NEET PG",
        "frontImage": "./cards/RAD-3-B.jpeg",
        "backImage": "./cards/RAD-3-F.jpeg",
        "question": "",
        "answer": "",
        "pearl": ""
      }
    ],
    "mcqs": [
      {
        "id": "mcq-rad-3-1",
        "topic": "MRI – T1, T2, FLAIR, STIR, SWI, DWI, ADC & DTI",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "Which of the following structures appears hyperintense on a T1-weighted MRI image?",
        "options": [
          "CSF",
          "Fat",
          "Cortical bone",
          "Air"
        ],
        "correctIndex": 1,
        "explanation": "Fat appears hyperintense on T1-weighted MRI, whereas simple CSF appears hypointense.",
        "pearl": "T1: Fat bright, fluid dark."
      },
      {
        "id": "mcq-rad-3-2",
        "topic": "MRI – T1, T2, FLAIR, STIR, SWI, DWI, ADC & DTI",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "Which MRI sequence suppresses the signal from CSF while maintaining the hyperintensity of many pathological lesions?",
        "options": [
          "T1-weighted imaging",
          "T2-weighted imaging",
          "FLAIR",
          "DWI"
        ],
        "correctIndex": 2,
        "explanation": "FLAIR (Fluid Attenuated Inversion Recovery) is a T2-weighted sequence in which CSF signal is suppressed, making periventricular and other lesions more conspicuous.",
        "pearl": "FLAIR = T2-weighted imaging with CSF suppression."
      },
      {
        "id": "mcq-rad-3-3",
        "topic": "MRI – T1, T2, FLAIR, STIR, SWI, DWI, ADC & DTI",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "A patient with suspected bone marrow edema undergoes MRI. Which sequence is particularly useful for detecting this finding?",
        "options": [
          "T1-weighted imaging",
          "STIR",
          "SWI",
          "DTI"
        ],
        "correctIndex": 1,
        "explanation": "STIR (Short Tau Inversion Recovery) suppresses fat signal and highlights fluid-related changes such as bone marrow edema.",
        "pearl": "STIR = Fat suppression + bone marrow edema detection."
      },
      {
        "id": "mcq-rad-3-4",
        "topic": "MRI – T1, T2, FLAIR, STIR, SWI, DWI, ADC & DTI",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "Which MRI sequence is particularly sensitive for detecting microhemorrhages in diffuse axonal injury?",
        "options": [
          "FLAIR",
          "STIR",
          "SWI",
          "DWI"
        ],
        "correctIndex": 2,
        "explanation": "Susceptibility Weighted Imaging (SWI) is highly sensitive to susceptibility effects produced by blood products and is useful for detecting microhemorrhages in diffuse axonal injury.",
        "pearl": "Diffuse axonal injury – SWI is an important MRI sequence."
      },
      {
        "id": "mcq-rad-3-5",
        "topic": "MRI – T1, T2, FLAIR, STIR, SWI, DWI, ADC & DTI",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "An MRI brain shows a hyperintense lesion on DWI and a corresponding hypointense lesion on ADC. What does this indicate?",
        "options": [
          "T2 shine-through",
          "True diffusion restriction",
          "Increased CSF flow",
          "Fat suppression"
        ],
        "correctIndex": 1,
        "explanation": "True diffusion restriction produces high signal on DWI and low signal on the ADC map. This is classically seen in acute ischemic stroke.",
        "pearl": "DWI bright + ADC dark = True diffusion restriction."
      },
      {
        "id": "mcq-rad-3-6",
        "topic": "MRI – T1, T2, FLAIR, STIR, SWI, DWI, ADC & DTI",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "Which MRI sequence is particularly useful for early detection of acute ischemic infarction?",
        "options": [
          "T1-weighted imaging",
          "DWI",
          "STIR",
          "DTI"
        ],
        "correctIndex": 1,
        "explanation": "Diffusion Weighted Imaging detects restricted water molecule movement and can demonstrate acute ischemic infarction early.",
        "pearl": "Acute ischemic stroke – DWI is highly sensitive."
      },
      {
        "id": "mcq-rad-3-7",
        "topic": "MRI – T1, T2, FLAIR, STIR, SWI, DWI, ADC & DTI",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "Which MRI technique is used to visualize and assess the orientation of white matter fibre tracts in the brain?",
        "options": [
          "SWI",
          "FLAIR",
          "DTI",
          "STIR"
        ],
        "correctIndex": 2,
        "explanation": "Diffusion Tensor Imaging (DTI) evaluates the directionality of water diffusion and helps visualize white matter fibre tracts.",
        "pearl": "DTI = White matter tract imaging."
      },
      {
        "id": "mcq-rad-3-8",
        "topic": "MRI – T1, T2, FLAIR, STIR, SWI, DWI, ADC & DTI",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "Which of the following is the preferred imaging modality for evaluating suspected ligament and cartilage injuries?",
        "options": [
          "Plain X-ray",
          "CT scan",
          "MRI",
          "PET scan"
        ],
        "correctIndex": 2,
        "explanation": "MRI provides excellent soft tissue contrast and is preferred for evaluating ligaments, cartilage and other soft tissue structures.",
        "pearl": "Ligaments + cartilage + soft tissues = MRI."
      },
      {
        "id": "mcq-rad-3-9",
        "topic": "MRI – T1, T2, FLAIR, STIR, SWI, DWI, ADC & DTI",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "A patient presents with suspected sacroiliitis. Which MRI sequence is particularly useful for detecting associated bone marrow edema?",
        "options": [
          "T1-weighted imaging",
          "STIR",
          "SWI",
          "DTI"
        ],
        "correctIndex": 1,
        "explanation": "STIR suppresses fat signal and highlights bone marrow edema, making it useful in detecting active inflammatory changes associated with sacroiliitis.",
        "pearl": "Sacroiliitis with bone marrow edema – STIR."
      },
      {
        "id": "mcq-rad-3-10",
        "topic": "MRI – T1, T2, FLAIR, STIR, SWI, DWI, ADC & DTI",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "Which of the following MRI sequences is based on gradient echo imaging and is particularly sensitive to magnetic susceptibility effects?",
        "options": [
          "SWI",
          "STIR",
          "FLAIR",
          "T1 spin echo"
        ],
        "correctIndex": 0,
        "explanation": "SWI is a gradient-echo-based MRI technique that exploits susceptibility differences and is sensitive to blood products and microbleeds.",
        "pearl": "SWI = Susceptibility + gradient echo."
      }
    ]
  },
  {
    "video": {
      "id": "vid-rad-4",
      "title": "USG BASICS",
      "subject": "Radiodiagnosis (Radiology)",
      "topic": "Ultrasound / Doppler USG",
      "exam": "NEET PG",
      "duration": "01:33",
      "uploadedAt": "Today",
      "isRecent": true,
      "mustKnow": true,
      "instructor": "ED PODS Faculty",
      "accentFrom": "#0891b2",
      "accentTo": "#0f172a",
      "embedUrl": "https://www.instagram.com/reel/DhQU9HEhL8O/?utm_source=ig_web_copy_link",
      "summary": "Rapid revision of basic USG findings, Doppler types, waveforms, DVT diagnosis, Mickey Mouse sign and arterial imaging.",
      "timestamps": [
        {
          "time": "00:00",
          "label": "Basic USG Findings"
        },
        {
          "time": "00:15",
          "label": "Types of Doppler USG"
        },
        {
          "time": "00:29",
          "label": "Doppler Waveforms"
        },
        {
          "time": "00:42",
          "label": "DVT – Doppler Findings"
        },
        {
          "time": "00:55",
          "label": "USG Thumb Rules"
        },
        {
          "time": "01:13",
          "label": "Mickey Mouse Sign"
        },
        {
          "time": "01:21",
          "label": "Arterial Disease Imaging"
        }
      ],
      "pearls": [
        "Posterior acoustic shadowing → Stones; dirty shadowing → Air.",
        "Anechoic with posterior enhancement → Fluid / cysts.",
        "Duplex = B-mode + Colour Doppler.",
        "Triplex = B-mode + Colour Doppler + Spectral Doppler.",
        "Triphasic waveform → Normal peripheral arteries.",
        "DVT → Non-compressible vein with absent flow.",
        "Mickey Mouse sign → Saphenofemoral junction (SFJ).",
        "Arterial disease: First Doppler USG; IOC CT angiography; Gold standard DSA."
      ]
    },
    "flashcards": [
      {
        "id": "fc-rad-img-4",
        "topic": "USG BASICS",
        "exam": "NEET PG",
        "frontImage": "./cards/8307D917-4E66-40A6-ACE1-5B097DC52F1F.png",
        "backImage": "./cards/1ED5E727-DF09-4C57-8029-1BA7CAF64426.png",
        "question": "",
        "answer": "",
        "pearl": ""
      }
    ],
    "mcqs": [
      {
        "id": "mcq-rad-4-1",
        "topic": "Ultrasound / Doppler USG",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "A gallbladder calculus on ultrasonography typically produces which finding?",
        "options": [
          "Posterior acoustic enhancement",
          "Posterior acoustic shadowing",
          "Reverberation artefact only",
          "Anechoic appearance without shadowing"
        ],
        "correctIndex": 1,
        "explanation": "Gallstones typically appear echogenic and produce posterior acoustic shadowing.",
        "pearl": "Stone → Posterior acoustic shadowing."
      },
      {
        "id": "mcq-rad-4-2",
        "topic": "Ultrasound / Doppler USG",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "An anechoic lesion with posterior acoustic enhancement on USG most likely represents:",
        "options": [
          "A calcified lesion",
          "A fluid-filled structure",
          "Air",
          "A bone lesion"
        ],
        "correctIndex": 1,
        "explanation": "Fluid-filled structures allow sound waves to pass through with relatively little attenuation, producing posterior acoustic enhancement.",
        "pearl": "Anechoic + posterior enhancement → Fluid / cyst."
      },
      {
        "id": "mcq-rad-4-3",
        "topic": "Ultrasound / Doppler USG",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "Which combination correctly describes Triplex ultrasonography?",
        "options": [
          "B-mode + Colour Doppler",
          "B-mode + Spectral Doppler",
          "B-mode + Colour Doppler + Spectral Doppler",
          "Colour Doppler + CT angiography"
        ],
        "correctIndex": 2,
        "explanation": "Triplex USG combines B-mode imaging, Colour Doppler and Spectral Doppler.",
        "pearl": "Duplex = B-mode + Colour Doppler. Triplex = B-mode + Colour + Spectral Doppler."
      },
      {
        "id": "mcq-rad-4-4",
        "topic": "Ultrasound / Doppler USG",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "In conventional Colour Doppler imaging, red colour generally indicates blood flow:",
        "options": [
          "Away from the probe",
          "Towards the probe",
          "With high velocity only",
          "With turbulent flow only"
        ],
        "correctIndex": 1,
        "explanation": "In the conventional BART colour convention, red indicates flow towards the probe and blue indicates flow away from the probe. The colour map can be reversed.",
        "pearl": "BART → Blue Away, Red Towards."
      },
      {
        "id": "mcq-rad-4-5",
        "topic": "Ultrasound / Doppler USG",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "A triphasic Doppler waveform is typically seen in:",
        "options": [
          "Normal peripheral arteries",
          "Normal peripheral veins",
          "Deep vein thrombosis",
          "Portal hypertension"
        ],
        "correctIndex": 0,
        "explanation": "A triphasic waveform is the typical normal Doppler waveform of peripheral extremity arteries.",
        "pearl": "Triphasic waveform → Normal peripheral arterial flow."
      },
      {
        "id": "mcq-rad-4-6",
        "topic": "Ultrasound / Doppler USG",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "A patient is suspected to have deep vein thrombosis. Which Doppler finding supports the diagnosis?",
        "options": [
          "Completely compressible vein",
          "Non-compressible vein",
          "Normal venous flow",
          "Triphasic arterial waveform"
        ],
        "correctIndex": 1,
        "explanation": "A thrombus within a vein prevents normal compression. Venous non-compressibility is a key diagnostic finding in compression ultrasonography.",
        "pearl": "DVT → Non-compressible vein."
      },
      {
        "id": "mcq-rad-4-7",
        "topic": "Ultrasound / Doppler USG",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "The Mickey Mouse sign on ultrasonography is associated with which anatomical region?",
        "options": [
          "Porta hepatis",
          "Saphenofemoral junction",
          "Popliteal fossa",
          "Carotid bifurcation"
        ],
        "correctIndex": 1,
        "explanation": "The Mickey Mouse sign is seen at the saphenofemoral junction. The common femoral artery and common femoral vein form the two rounded structures, with the great saphenous vein forming the superficial component.",
        "pearl": "Mickey Mouse sign → SFJ. Identify CFA, CFV and GSV."
      },
      {
        "id": "mcq-rad-4-8",
        "topic": "Ultrasound / Doppler USG",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "Which investigation is commonly used as the initial non-invasive imaging modality for suspected peripheral arterial disease?",
        "options": [
          "Digital subtraction angiography",
          "CT angiography",
          "USG Doppler",
          "MRI angiography"
        ],
        "correctIndex": 2,
        "explanation": "Duplex USG Doppler is a commonly used non-invasive investigation for evaluating peripheral arterial disease.",
        "pearl": "PAD → Duplex Doppler for initial non-invasive assessment."
      },
      {
        "id": "mcq-rad-4-9",
        "topic": "Ultrasound / Doppler USG",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "Which ultrasound view is used to identify free intraperitoneal fluid in the hepatorenal recess?",
        "options": [
          "Splenorenal view",
          "Morrison’s pouch view",
          "Suprapubic view",
          "Subxiphoid cardiac view"
        ],
        "correctIndex": 1,
        "explanation": "Morrison’s pouch is the hepatorenal recess between the liver and right kidney. It is an important site to assess for free fluid during FAST examination.",
        "pearl": "Morrison’s pouch → Hepatorenal recess → RUQ FAST view."
      },
      {
        "id": "mcq-rad-4-10",
        "topic": "Ultrasound / Doppler USG",
        "exam": "NEET PG",
        "difficulty": "High-Yield",
        "question": "Which investigation is used as the first-line imaging modality for suspected lower-limb deep vein thrombosis?",
        "options": [
          "CT venography",
          "MR venography",
          "Compression venous Doppler USG",
          "Digital subtraction angiography"
        ],
        "correctIndex": 2,
        "explanation": "Compression venous ultrasonography with Doppler assessment is the first-line imaging investigation for suspected lower-limb DVT.",
        "pearl": "Suspected DVT → Compression venous Doppler USG."
      }
    ]
  },
  {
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
  },
  
  {
    video: {
      id: 'vid-rad-6',
      title: 'Must-Know 6 APPROACH TO FOREIGN BODY',
      subject: 'Radiodiagnosis (Radiology)',
      topic: 'Foreign Body – X-Ray Signs & Management',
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
        'High-yield revision of the radiological approach to foreign bodies, including oesophageal and tracheal foreign bodies, button battery identification, double-density sign, bevelled margin, liquefactive necrosis and stomach foreign body management.',
      timestamps: [
        { time: '00:00', label: 'Introduction – Approach to Foreign Body' },
        { time: '00:06', label: 'Oesophageal Foreign Body' },
        { time: '00:23', label: 'Tracheal Foreign Body' },
        { time: '00:40', label: 'Button Battery – Double-Density Sign' },
        { time: '00:48', label: 'Button Battery – Bevelled Margin' },
        { time: '00:53', label: 'Button Battery – Immediate Removal' },
        { time: '01:00', label: 'Alkali – Liquefactive Necrosis' },
        { time: '01:06', label: 'Stomach Foreign Body' },
        { time: '01:17', label: 'Four-Point Recap' },
        { time: '01:23', label: 'Quick Memory Check' },
        { time: '01:36', label: 'Active Recall Worksheet' },
      ],
      pearls: [
        'Oesophageal foreign body – Upper GI endoscopy.',
        'Tracheal foreign body – Rigid bronchoscopy.',
        'Button battery – Double-density sign.',
        'Double-density sign is also called the double rim or halo sign.',
        'Button battery – Bevelled margin.',
        'Button battery – Remove immediately.',
        'Alkali causes liquefactive necrosis.',
        'Stomach foreign body – Wait and watch (as presented in this lesson).',
      ],
    },

    flashcards: [
      {
        id: 'fc-rad-img-6',
        exam: 'NEET PG',
        frontImage: './cards/RAD-6-B.png',
        backImage: './cards/RAD-6-F.png',
        question:
          'Recall the radiological approach to foreign bodies: oesophagus, trachea, button battery and stomach.',
        answer:
          'Oesophagus – Upper GI endoscopy.\nTrachea – Rigid bronchoscopy.\nButton battery – Double-density sign, bevelled margin, remove immediately.\nInjury – Alkali causes liquefactive necrosis.\nStomach – Wait and watch.',
        pearl:
          'Remember the button battery: Double-density sign + Bevelled margin + Immediate removal.',
      },
    ],

    mcqs: [
      {
        id: 'mcq-rad-6-1',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question: 'A child presents with an oesophageal foreign body. Which procedure is highlighted for its management?',
        options: ['Upper GI endoscopy', 'Rigid bronchoscopy', 'Wait and watch', 'Double-density imaging'],
        correctIndex: 0,
        explanation: 'Upper GI endoscopy is the key procedure associated with an oesophageal foreign body.',
        pearl: 'Oesophagus → Upper GI endoscopy.',
      },
      {
        id: 'mcq-rad-6-2',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question: 'Which procedure is used for removal of a tracheal foreign body?',
        options: ['Upper GI endoscopy', 'Rigid bronchoscopy', 'Wait and watch', 'Liquefactive necrosis'],
        correctIndex: 1,
        explanation: 'Rigid bronchoscopy is the removal procedure highlighted for tracheal foreign bodies.',
        pearl: 'Trachea → Rigid bronchoscopy.',
      },
      {
        id: 'mcq-rad-6-3',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question: 'Which radiological sign is associated with a button battery on an AP X-ray?',
        options: ['Double-density sign', 'Single-density sign', 'Air-fluid level', 'Bevelled shadow sign'],
        correctIndex: 0,
        explanation: 'A button battery produces the characteristic double-density sign on an AP X-ray.',
        pearl: 'Button battery → Double-density sign.',
      },
      {
        id: 'mcq-rad-6-4',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question: 'The double-density sign seen with a button battery is also known as which of the following?',
        options: ['Air bronchogram sign', 'Double rim / halo sign', 'Silhouette sign', 'Deep sulcus sign'],
        correctIndex: 1,
        explanation: 'The double-density sign is also called the double rim or halo sign.',
        pearl: 'Double-density sign = Double rim sign = Halo sign.',
      },
      {
        id: 'mcq-rad-6-5',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question: 'Which margin is characteristic of a button battery in the supplied radiological description?',
        options: ['Smooth margin', 'Irregular margin', 'Bevelled margin', 'Spiculated margin'],
        correctIndex: 2,
        explanation: 'A button battery is associated with a bevelled margin.',
        pearl: 'Button battery → Bevelled margin.',
      },
      {
        id: 'mcq-rad-6-6',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question: 'What is the key management principle for a button battery foreign body?',
        options: ['Wait and watch', 'Remove immediately', 'Observe without intervention', 'Perform rigid bronchoscopy in every case'],
        correctIndex: 1,
        explanation: 'The key management point highlighted for a button battery is immediate removal.',
        pearl: 'Button battery → Remove immediately.',
      },
      {
        id: 'mcq-rad-6-7',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question: 'Alkali injury caused by a button battery results in which type of necrosis?',
        options: ['Coagulative necrosis', 'Caseous necrosis', 'Liquefactive necrosis', 'Fat necrosis'],
        correctIndex: 2,
        explanation: 'Alkali causes liquefactive necrosis.',
        pearl: 'Alkali → Liquefactive necrosis.',
      },
      {
        id: 'mcq-rad-6-8',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question: 'Which management approach is highlighted for a stomach foreign body in this lesson?',
        options: ['Rigid bronchoscopy', 'Upper GI endoscopy', 'Immediate removal in every case', 'Wait and watch'],
        correctIndex: 3,
        explanation: 'The stomach foreign body management point presented in this lesson is wait and watch.',
        pearl: 'Stomach foreign body → Wait and watch.',
      },
      {
        id: 'mcq-rad-6-9',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question: 'A button battery is identified on an AP X-ray. Which combination of radiological findings is characteristic?',
        options: ['Single rim and smooth margin', 'Double-density sign and bevelled margin', 'Air-fluid level and irregular margin', 'Double rim and spiculated margin'],
        correctIndex: 1,
        explanation: 'The characteristic findings highlighted are the double-density sign and bevelled margin.',
        pearl: 'Double-density sign + Bevelled margin.',
      },
      {
        id: 'mcq-rad-6-10',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question: 'Which of the following correctly matches the foreign body location with its corresponding approach?',
        options: ['Oesophagus – Rigid bronchoscopy', 'Trachea – Upper GI endoscopy', 'Oesophagus – Upper GI endoscopy', 'Stomach – Rigid bronchoscopy'],
        correctIndex: 2,
        explanation: 'Oesophageal foreign body is associated with upper GI endoscopy, whereas tracheal foreign body is associated with rigid bronchoscopy.',
        pearl: 'Oesophagus → Upper GI endoscopy; Trachea → Rigid bronchoscopy.',
      }
    ]
  },
  {
    video: {
      id: 'vid-rad-7',
      title: 'MUST-KNOW 7 GI & HBP RADIOLOGY',
      subject: 'Radiodiagnosis (Radiology)',
      topic: 'GI Contrast Studies & Oesophageal Radiological Signs',
      exam: 'NEET PG',
      duration: '01:50',
      uploadedAt: 'Today',
      isRecent: true,
      mustKnow: true,
      instructor: 'ED PODS Faculty',
      accentFrom: '#0891b2',
      accentTo: '#0f172a',
      embedUrl: '',
      summary:
        'High-yield GI radiology revision covering five barium studies, achalasia cardia, carcinoma oesophagus, eosinophilic oesophagitis, Candida oesophagitis and diffuse oesophageal spasm with their characteristic radiological appearances.',
      timestamps: [
        { time: '00:00', label: 'Introduction' },
        { time: '00:07', label: 'Five Important Barium Studies' },
        { time: '00:30', label: 'Achalasia Cardia – Bird Beak Sign' },
        { time: '00:48', label: 'Carcinoma Oesophagus – Rat Tail Sign' },
        { time: '01:00', label: 'Other Oesophageal Appearances' },
        { time: '01:19', label: 'All Points Completed' },
        { time: '01:23', label: 'Quick Memory Check' },
        { time: '01:38', label: 'Active Recall Worksheet' }
      ],
      pearls: [
        'Barium swallow – Oesophagus.',
        'Barium meal – Stomach + proximal duodenum.',
        'Barium meal follow-through – Small bowel.',
        'Barium enteroclysis – Tube advanced up to DJ flexure for better distension.',
        'Barium enema – Large bowel; incomplete haustra.',
        'Achalasia cardia – Bird beak sign.',
        'Achalasia cardia – LES fails to relax; deficiency of VIP and NO.',
        'Achalasia cardia – IOC: Oesophageal manometry.',
        'Carcinoma oesophagus – Rat tail sign; IOC: Upper GI endoscopy + biopsy.',
        'Eosinophilic oesophagitis – Pseudo-trachea and feline oesophagus.',
        'Candida oesophagitis – Shaggy oesophagus; associated with HIV-AIDS; AIDS-defining illness.',
        'Diffuse oesophageal spasm – Corkscrew oesophagus.'
      ]
    },

    flashcards: [
      {
        id: 'fc-rad-img-7',
        exam: 'NEET PG',
        frontImage: './cards/RAD-7-B.png',
        backImage: './cards/8175C923-D2CB-4419-9A81-41B9759CB436.png',
        question:
          'Identify the five barium studies and the characteristic radiological signs of important oesophageal disorders.',
        answer:
          'Barium swallow – Oesophagus; Barium meal – Stomach + proximal duodenum; Barium meal follow-through – Small bowel; Barium enteroclysis – Tube up to DJ flexure; Barium enema – Large bowel. Achalasia – Bird beak; Carcinoma – Rat tail; Eosinophilic oesophagitis – Pseudo-trachea / Feline oesophagus; Candida – Shaggy oesophagus; Diffuse oesophageal spasm – Corkscrew oesophagus.',
        pearl:
          'Remember the characteristic oesophageal radiological signs: Bird beak, Rat tail, Pseudo-trachea, Feline, Shaggy and Corkscrew.'
      }
    ],

    mcqs: [
      {
        id: 'mcq-rad-7-1',
        exam: 'NEET PG',
        difficulty: 'Easy',
        question:
          'Which contrast study is primarily used to visualise the oesophagus?',
        options: [
          'Barium swallow',
          'Barium meal',
          'Barium enema',
          'Barium meal follow-through'
        ],
        correctIndex: 0,
        explanation:
          'Barium swallow is used to visualise the oesophagus.',
        pearl:
          'Barium swallow = Oesophagus.'
      },
      {
        id: 'mcq-rad-7-2',
        exam: 'NEET PG',
        difficulty: 'Easy',
        question:
          'Barium meal primarily demonstrates which anatomical structures?',
        options: [
          'Oesophagus only',
          'Stomach and proximal duodenum',
          'Entire large bowel',
          'Small bowel only'
        ],
        correctIndex: 1,
        explanation:
          'Barium meal is used to visualise the stomach and proximal duodenum.',
        pearl:
          'Barium meal = Stomach + proximal duodenum.'
      },
      {
        id: 'mcq-rad-7-3',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question:
          'In barium enteroclysis, the tube is advanced up to which anatomical landmark?',
        options: [
          'Pylorus',
          'Terminal ileum',
          'Duodenojejunal flexure',
          'Ileocecal junction'
        ],
        correctIndex: 2,
        explanation:
          'In barium enteroclysis, the tube is advanced up to the DJ flexure to achieve better small-bowel distension.',
        pearl:
          'Enteroclysis = Tube up to DJ flexure + better distension.'
      },
      {
        id: 'mcq-rad-7-4',
        exam: 'NEET PG',
        difficulty: 'Easy',
        question:
          'Which barium study is used to visualise the large bowel?',
        options: [
          'Barium swallow',
          'Barium meal',
          'Barium meal follow-through',
          'Barium enema'
        ],
        correctIndex: 3,
        explanation:
          'Barium enema is used to visualise the large bowel. Incomplete haustra are highlighted in the study material.',
        pearl:
          'Barium enema = Large bowel.'
      },
      {
        id: 'mcq-rad-7-5',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question:
          'Bird beak appearance on barium swallow is characteristic of which condition?',
        options: [
          'Carcinoma oesophagus',
          'Achalasia cardia',
          'Candida oesophagitis',
          'Diffuse oesophageal spasm'
        ],
        correctIndex: 1,
        explanation:
          'Achalasia cardia produces distal tapering of the oesophagus, resulting in the characteristic bird beak appearance.',
        pearl:
          'Bird beak sign = Achalasia cardia.'
      },
      {
        id: 'mcq-rad-7-6',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question:
          'Deficiency of which inhibitory neurotransmitters is associated with achalasia cardia?',
        options: [
          'Acetylcholine and dopamine',
          'Serotonin and adrenaline',
          'VIP and nitric oxide',
          'GABA and glutamate'
        ],
        correctIndex: 2,
        explanation:
          'Achalasia cardia is associated with deficiency of inhibitory neurotransmitters VIP (vasoactive intestinal peptide) and NO (nitric oxide), resulting in failure of LES relaxation.',
        pearl:
          'Achalasia = VIP and NO deficiency.'
      },
      {
        id: 'mcq-rad-7-7',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question:
          'Rat tail sign on barium swallow is associated with which condition?',
        options: [
          'Achalasia cardia',
          'Eosinophilic oesophagitis',
          'Carcinoma oesophagus',
          'Diffuse oesophageal spasm'
        ],
        correctIndex: 2,
        explanation:
          'Carcinoma oesophagus produces irregular narrowing with tapering, described as the rat tail sign.',
        pearl:
          'Rat tail sign = Carcinoma oesophagus.'
      },
      {
        id: 'mcq-rad-7-8',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question:
          'What is the investigation of choice for confirming achalasia cardia?',
        options: [
          'Barium enema',
          'Oesophageal manometry',
          'CT abdomen',
          'Upper GI endoscopy with biopsy'
        ],
        correctIndex: 1,
        explanation:
          'Oesophageal manometry is the investigation of choice for assessing achalasia cardia.',
        pearl:
          'Achalasia = Manometry.'
      },
      {
        id: 'mcq-rad-7-9',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question:
          'Pseudo-trachea and feline oesophagus appearances are associated with which condition?',
        options: [
          'Candida oesophagitis',
          'Carcinoma oesophagus',
          'Eosinophilic oesophagitis',
          'Achalasia cardia'
        ],
        correctIndex: 2,
        explanation:
          'Eosinophilic oesophagitis is associated with pseudo-trachea and feline oesophagus appearances.',
        pearl:
          'Eosinophilic oesophagitis = Pseudo-trachea + Feline oesophagus.'
      },
      {
        id: 'mcq-rad-7-10',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question:
          'Which of the following correctly matches oesophageal disorders with their characteristic radiological appearances?',
        options: [
          'Candida – Bird beak; Diffuse spasm – Rat tail',
          'Candida – Shaggy oesophagus; Diffuse spasm – Corkscrew oesophagus',
          'Candida – Corkscrew; Diffuse spasm – Shaggy oesophagus',
          'Candida – Rat tail; Diffuse spasm – Feline oesophagus'
        ],
        correctIndex: 1,
        explanation:
          'Candida oesophagitis produces a shaggy oesophagus appearance and is associated with HIV-AIDS. Diffuse oesophageal spasm produces a corkscrew appearance.',
        pearl:
          'Candida = Shaggy; Diffuse oesophageal spasm = Corkscrew.'
      }
    ]
  },
  
    {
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
      summary: 'High-yield GI radiology revision covering intussusception signs and enema treatment, congenital diaphragmatic hernia types and management, and sliding versus rolling hiatal hernia.',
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
        question: 'Identify the three GI radiology conditions and recall their characteristic imaging findings.',
        answer: 'Intussusception: Target sign on USG and coiled spring sign on contrast enema. CDH: Bowel loops in the thorax. Hiatal hernia: Retrocardiac air-fluid level.',
        pearl: 'Target sign → Intussusception; Coiled spring → Contrast enema; Retrocardiac air-fluid level → Hiatal hernia.',
      },
    ],

    mcqs: [
      {
        id: 'mcq-rad-8-1',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question: 'A 7-month-old infant presents with red currant jelly stools. What is the most common type of intussusception?',
        options: [
          'Jejuno-jejunal',
          'Ileo-colic',
          'Colo-colic',
          'Ileo-ileal',
        ],
        correctIndex: 1,
        explanation: 'Ileo-colic intussusception is the most common type and typically occurs in infants around 6–8 months of age.',
        pearl: 'Most common intussusception → Ileo-colic.',
      },
      {
        id: 'mcq-rad-8-2',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question: 'Which of the following is the characteristic ultrasonographic finding in intussusception?',
        options: [
          'Coiled spring sign',
          'Target sign',
          'String sign',
          'Bird beak sign',
        ],
        correctIndex: 1,
        explanation: 'The target or donut sign is a characteristic transverse ultrasound appearance of intussusception.',
        pearl: 'Intussusception on USG → Target sign.',
      },
      {
        id: 'mcq-rad-8-3',
        exam: 'INI-CET',
        difficulty: 'High-Yield',
        question: 'Which radiological sign is classically associated with intussusception on contrast enema?',
        options: [
          'Double bubble sign',
          'Coiled spring sign',
          'Coffee bean sign',
          'String of pearls sign',
        ],
        correctIndex: 1,
        explanation: 'The coiled spring sign is classically demonstrated on contrast enema in intussusception.',
        pearl: 'Coiled spring sign → Intussusception on contrast enema.',
      },
      {
        id: 'mcq-rad-8-4',
        exam: 'FMGE',
        difficulty: 'High-Yield',
        question: 'Which of the following is a diagnostic and therapeutic modality for intussusception?',
        options: [
          'Barium enema',
          'Plain abdominal X-ray alone',
          'CT brain',
          'MRI spine',
        ],
        correctIndex: 0,
        explanation: 'Barium enema is described as both diagnostic and therapeutic in intussusception. Air enema is another diagnostic and therapeutic option.',
        pearl: 'Barium enema → Dx + Rx.',
      },
      {
        id: 'mcq-rad-8-5',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question: 'Which is the most common type of congenital diaphragmatic hernia?',
        options: [
          'Morgagni hernia',
          'Bochdalek hernia',
          'Sliding hiatal hernia',
          'Rolling hiatal hernia',
        ],
        correctIndex: 1,
        explanation: 'Bochdalek hernia is the most common type of congenital diaphragmatic hernia. It is usually posterolateral and left-sided.',
        pearl: 'Most common CDH → Bochdalek.',
      },
      {
        id: 'mcq-rad-8-6',
        exam: 'INI-CET',
        difficulty: 'High-Yield',
        question: 'What is the most important prognostic factor in congenital diaphragmatic hernia?',
        options: [
          'Neonatal respiratory rate',
          'Pulmonary hypoplasia',
          'Presence of hiatal hernia',
          'Age at weaning',
        ],
        correctIndex: 1,
        explanation: 'Pulmonary hypoplasia is the most important prognostic factor in congenital diaphragmatic hernia.',
        pearl: 'CDH prognosis → Pulmonary hypoplasia.',
      },
      {
        id: 'mcq-rad-8-7',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question: 'Which of the following should be avoided during initial management of congenital diaphragmatic hernia?',
        options: [
          'Endotracheal intubation',
          'Nasogastric tube insertion',
          'Bag-mask ventilation',
          'Surgical repair',
        ],
        correctIndex: 2,
        explanation: 'Bag-mask ventilation is contraindicated in CDH because it may distend the intrathoracic bowel and worsen respiratory compromise.',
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
        explanation: 'Sliding hiatal hernia is the most common type and involves upward displacement of the gastroesophageal junction.',
        pearl: 'Most common hiatal hernia → Sliding.',
      },
      {
        id: 'mcq-rad-8-9',
        exam: 'INI-CET',
        difficulty: 'High-Yield',
        question: 'In rolling (paraesophageal) hiatal hernia, which part of the stomach moves above the diaphragm while the GE junction remains normal?',
        options: [
          'Antrum',
          'Pylorus',
          'Fundus',
          'Duodenum',
        ],
        correctIndex: 2,
        explanation: 'In rolling hiatal hernia, the fundus moves above the diaphragm while the gastroesophageal junction remains in its normal position.',
        pearl: 'Rolling hernia → Fundus moves up; GE junction remains normal.',
      },
      {
        id: 'mcq-rad-8-10',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question: 'Which chest X-ray finding is classically associated with hiatal hernia?',
        options: [
          'Air crescent sign',
          'Retrocardiac air-fluid level',
          'Deep sulcus sign',
          'Continuous diaphragm sign',
        ],
        correctIndex: 1,
        explanation: 'A retrocardiac air-fluid level is a characteristic radiological finding associated with hiatal hernia.',
        pearl: 'Hiatal hernia → Retrocardiac air-fluid level.',
      },
    ],
  },

    {
    video: {
      id: 'vid-rad-9',
      title: 'Must-Know 9 GI RADIOLOGY – UNIFIED PART 3',
      subject: 'Radiodiagnosis (Radiology)',
      topic: 'Congenital GI Obstruction, Midgut Volvulus, Pneumoperitoneum & NEC',
      exam: 'NEET PG • INI-CET • FMGE',
      duration: '02:00',
      uploadedAt: 'Today',
      isRecent: true,
      mustKnow: true,
      instructor: 'ED PODS Faculty',
      accentFrom: '#0891b2',
      accentTo: '#0f172a',
      embedUrl: 'https://www.instagram.com/reel/DhW75m9ofwL/?utm_source=ig_web_copy_link&avpt=MzRlODBiNWFlZA==',
      summary: 'High-yield GI radiology revision covering pyloric stenosis, duodenal and jejunal atresia, midgut volvulus, pneumoperitoneum and necrotizing enterocolitis with their characteristic imaging signs.',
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
        question: 'Recall the imaging signs of pyloric stenosis, duodenal & jejunal atresia, midgut volvulus, pneumoperitoneum and NEC.',
        answer: "Pyloric stenosis: length >16 mm, thickness >4 mm. Duodenal atresia: Double Bubble (Down's). Jejunal atresia: Triple Bubble. Midgut volvulus: Cork-Screw (UGI) / Whirlpool (CT). Pneumoperitoneum: air under diaphragm (Left Lateral Decubitus if too sick). NEC Stage 3b: Football Sign.",
        pearl: 'Barium is contraindicated in perforation; Ladd Procedure for midgut volvulus.',
      },
    ],
    mcqs: [
      {
        id: 'mcq-rad-9-1',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question: 'An infant presents with projectile non-bilious vomiting. Ultrasound shows pyloric length of 18 mm and muscle thickness of 5 mm. What is the most likely diagnosis?',
        options: [
          'Duodenal atresia',
          'Congenital hypertrophic pyloric stenosis',
          'Jejunal atresia',
          'Midgut volvulus',
        ],
        correctIndex: 1,
        explanation: 'Projectile non-bilious vomiting with pyloric length >16 mm and muscle thickness >4 mm suggests congenital hypertrophic pyloric stenosis.',
        pearl: 'USG is the investigation of choice.',
      },
      {
        id: 'mcq-rad-9-2',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question: 'A neonate presents with bilious vomiting. Abdominal X-ray shows the Double Bubble Sign. Which association is classically seen?',
        options: [
          'Turner Syndrome',
          "Down's Syndrome",
          'Marfan Syndrome',
          'Noonan Syndrome',
        ],
        correctIndex: 1,
        explanation: "Duodenal atresia produces the Double Bubble Sign and is associated with Down's Syndrome.",
        pearl: 'Double Bubble = Duodenal atresia.',
      },
      {
        id: 'mcq-rad-9-3',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question: 'Triple Bubble Sign on neonatal abdominal X-ray is suggestive of:',
        options: [
          'Pyloric stenosis',
          'Duodenal atresia',
          'Jejunal atresia',
          'Midgut volvulus',
        ],
        correctIndex: 2,
        explanation: 'Jejunal atresia classically produces the Triple Bubble Sign.',
        pearl: 'Three bubbles = Jejunal atresia.',
      },
      {
        id: 'mcq-rad-9-4',
        exam: 'INI-CET',
        difficulty: 'High-Yield',
        question: 'A neonate with bilious vomiting has a Cork-Screw Sign on upper GI Gastrograffin study. What is the likely diagnosis?',
        options: [
          'Midgut volvulus with malrotation',
          'Pyloric stenosis',
          'Duodenal atresia',
          'Necrotizing enterocolitis',
        ],
        correctIndex: 0,
        explanation: 'The Cork-Screw Sign on upper GI contrast study is characteristic of midgut volvulus with malrotation.',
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
        explanation: 'The treatment of midgut volvulus with malrotation is the Ladd Procedure.',
        pearl: 'Cork-Screw on upper GI; Whirlpool on CT.',
      },
      {
        id: 'mcq-rad-9-6',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question: 'A patient with abdominal pain, guarding and rigidity is suspected to have pneumoperitoneum. Which X-ray finding supports the diagnosis?',
        options: [
          'Air-fluid level in stomach',
          'Air under diaphragm',
          'Double Bubble Sign',
          'Football Sign',
        ],
        correctIndex: 1,
        explanation: 'Free air beneath the diaphragm on erect PA chest X-ray suggests pneumoperitoneum.',
        pearl: 'Look for air under the diaphragm.',
      },
      {
        id: 'mcq-rad-9-7',
        exam: 'INI-CET',
        difficulty: 'High-Yield',
        question: 'A patient suspected of pneumoperitoneum is too sick to stand for an erect chest X-ray. Which position is useful?',
        options: [
          'Prone position',
          'Left Lateral Decubitus',
          'Trendelenburg position',
          'Right lateral decubitus',
        ],
        correctIndex: 1,
        explanation: 'Left Lateral Decubitus X-ray is used when the patient is too sick to stand.',
        pearl: 'Alternative positioning: Left Lateral Decubitus.',
      },
      {
        id: 'mcq-rad-9-8',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question: 'Which contrast agent is contraindicated in cases of suspected GI perforation?',
        options: [
          'Gastrograffin',
          'Barium',
          'Oral contrast',
          'Water',
        ],
        correctIndex: 1,
        explanation: 'Barium is contraindicated in cases of perforation.',
        pearl: 'Remember the barium contraindication.',
      },
      {
        id: 'mcq-rad-9-9',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question: 'A neonate with necrotizing enterocolitis has Stage 3b disease. Which radiological sign is associated with pneumoperitoneum?',
        options: [
          'Whirlpool Sign',
          'Cork-Screw Sign',
          'Football Sign',
          'Single Bubble Sign',
        ],
        correctIndex: 2,
        explanation: 'Stage 3b necrotizing enterocolitis is associated with pneumoperitoneum, producing the Football Sign on supine X-ray.',
        pearl: 'NEC Stage 3b = Pneumoperitoneum = Football Sign.',
      },
      {
        id: 'mcq-rad-9-10',
        exam: 'FMGE',
        difficulty: 'High-Yield',
        question: 'Which investigation is identified as the most sensitive for detecting perforation in this GI radiology revision?',
        options: [
          'Plain abdominal X-ray',
          'Ultrasound',
          'CECT + oral contrast',
          'MRI abdomen',
        ],
        correctIndex: 2,
        explanation: 'CECT + oral contrast is identified as the most sensitive investigation in the supplied revision material.',
        pearl: 'Barium is contraindicated in perforation.',
      },
    ],
  },
    {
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
      summary: 'High-yield X-ray differentiation of small vs large bowel obstruction and sigmoid vs caecal volvulus, including key signs, risk factors, and management.',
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
        question: 'What is the most common cause of small bowel obstruction (SBO)?',
        options: [
          'Colorectal cancer',
          'Adhesions due to previous surgery',
          'Volvulus',
          'Intussusception',
        ],
        correctIndex: 1,
        explanation: 'Adhesions, particularly following previous abdominal surgery, are the most common cause of SBO.',
        pearl: 'Always look for a history of prior abdominal surgery when suspecting SBO.',
      },
      {
        id: 'mcq-rad-10-2',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question: 'Which of the following findings is characteristic of small bowel obstruction on abdominal X-ray?',
        options: [
          'Peripheral dilated loops with haustra',
          'Central dilated loops with valvulae conniventes',
          'Diameter greater than 6 cm',
          'Prominent haustral markings',
        ],
        correctIndex: 1,
        explanation: 'SBO typically shows central distribution, diameter greater than 3 cm, and prominent valvulae conniventes.',
        pearl: 'SBO follows the 3-6-9 rule: small bowel is considered dilated when >3 cm.',
      },
      {
        id: 'mcq-rad-10-3',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question: 'A patient has abdominal distension and vomiting. Abdominal X-ray shows peripheral dilated bowel loops with prominent haustral markings. The most likely diagnosis is:',
        options: [
          'Small bowel obstruction',
          'Large bowel obstruction',
          'Sigmoid volvulus',
          'Caecal volvulus',
        ],
        correctIndex: 1,
        explanation: 'LBO shows peripheral distribution and prominent haustra. Its diameter is greater than 6 cm.',
        pearl: 'Large bowel sits peripherally like a picture frame and shows incomplete haustral folds.',
      },
      {
        id: 'mcq-rad-10-4',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question: 'Which of the following is correctly matched with small bowel obstruction?',
        options: [
          'Diameter greater than 6 cm',
          'Haustra prominently visible',
          'Step-ladder sign',
          'Peripheral distribution',
        ],
        correctIndex: 2,
        explanation: 'The step-ladder sign is associated with SBO. Valvulae conniventes are prominent, while haustra are absent.',
        pearl: 'Central, stacked loops of SBO create the classic step-ladder appearance.',
      },
      {
        id: 'mcq-rad-10-5',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question: 'Which abdominal X-ray position is particularly useful for demonstrating air-fluid levels?',
        options: [
          'Supine view',
          'Erect view',
          'Prone view',
          'Lateral decubitus view',
        ],
        correctIndex: 1,
        explanation: 'Both supine and erect views are used, but the erect view better demonstrates air-fluid levels.',
        pearl: 'Gravity separates air and fluid horizontally on an erect abdominal X-ray.',
      },
      {
        id: 'mcq-rad-10-6',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question: 'An elderly patient with chronic constipation presents with abdominal distension. X-ray shows two dilated ahaustral loops with a coffee bean appearance. What is the most likely diagnosis?',
        options: [
          'Caecal volvulus',
          'Sigmoid volvulus',
          'Small bowel obstruction',
          'Large bowel malignancy',
        ],
        correctIndex: 1,
        explanation: 'Sigmoid volvulus is associated with elderly patients and constipation. Its characteristic appearance is the coffee bean or bent tube appearance.',
        pearl: 'Two ahaustral loops arising from the pelvis form the classic coffee bean sign.',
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
        explanation: 'Sigmoid volvulus is classically associated with an ahaustral appearance, two loops, and the coffee bean sign.',
        pearl: 'Remember Sigmoid = 2 loops, ahaustral, coffee bean sign.',
      },
      {
        id: 'mcq-rad-10-8',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question: 'Which of the following is the characteristic radiological finding of caecal volvulus?',
        options: [
          'Coffee bean sign',
          'Bent tube appearance',
          'C-sign',
          'Step-ladder sign',
        ],
        correctIndex: 2,
        explanation: 'Caecal volvulus shows haustra, typically one dilated loop, and a C-sign.',
        pearl: 'Remember Caecal = C-sign, 1 loop, haustra present.',
      },
      {
        id: 'mcq-rad-10-9',
        exam: 'NEET PG',
        difficulty: 'High-Yield',
        question: 'Which of the following is correctly matched regarding volvulus management?',
        options: [
          'Sigmoid volvulus – Surgery in all cases',
          'Caecal volvulus – Endoscopic detorsion',
          'Sigmoid volvulus – Flatus tube / Endoscopic detorsion',
          'Caecal volvulus – Conservative management',
        ],
        correctIndex: 2,
        explanation: 'Flatus tube or endoscopic detorsion is used for sigmoid volvulus, whereas caecal volvulus typically requires surgery.',
        pearl: 'Uncomplicated sigmoid volvulus is decompressed endoscopically; caecal volvulus is surgical.',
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
        explanation: 'Sigmoid volvulus is classically associated with elderly patients and chronic constipation, while caecal volvulus is associated with pregnancy.',
        pearl: 'Match the demographics: elderly/constipated for sigmoid, younger/pregnancy for caecal.',
      },
    ],
  },
 ];

// Auto-generated exports (no need to edit below when adding a new lesson)
export const SAMPLE_VIDEOS = LESSONS.map((lesson) => ({
  ...lesson.video,
  thumbnail: lesson.video.thumbnail || lesson.flashcards?.[0]?.backImage || '',
}));

export const SAMPLE_FLASHCARDS = LESSONS.flatMap((lesson) =>
  (lesson.flashcards || []).map((card) => ({
    videoId: lesson.video.id,
    subject: lesson.video.subject,
    topic: lesson.video.topic,
    ...card,
  }))
);

export const SAMPLE_MCQS = LESSONS.flatMap((lesson) =>
  (lesson.mcqs || []).map((mcq) => ({
    videoId: lesson.video.id,
    subject: lesson.video.subject,
    topic: lesson.video.topic,
    ...mcq,
  }))
);

export const REVISION_STAGES = [
  { day: 0, label: 'Day 0', name: 'Learn', short: 'Initial pod & notes' },
  { day: 3, label: 'Day 3', name: 'First Recall', short: 'Active recall check' },
  { day: 7, label: 'Day 7', name: 'Second Recall', short: 'Lock in core pearls' },
  { day: 21, label: 'Day 21', name: 'Final Recall', short: 'Long-term mastery' },
];

export const STAGE_DAYS = [0, 3, 7, 21];


export const DEFAULT_REVISIONS = [];


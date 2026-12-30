import { daysFromNow } from '../utils/dates';
import mk1 from './mk-1';
import mk2 from './mk-2';
import mk3 from './mk-3';
import mk4 from './mk-4';
import mk5 from './mk-5';
import mk6 from './mk-6';
import mk7 from './mk-7';
import mk8 from './mk-8';
import mk9 from './mk-9';
import mk10 from './mk-10';
import mk11 from './mk-11';
import mk12 from './mk-12';
import mk13 from './mk-13';
import mk14 from './mk-14';

import CONCEPT_VIDEOS from './concept-videos';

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

// Each lesson now lives in its own folder inside src/data/
export const LESSONS = [
  mk1,
  mk2,
  mk3,
  mk4,
  mk5,
  mk6,
  mk7,
  mk8,
  mk9,
  mk10,
  mk11,
  mk12,
  mk13,
  mk14,
];

// Auto-generated exports (no need to edit below when adding a new lesson)
export const SAMPLE_VIDEOS = [
  ...LESSONS.map((lesson) => ({
    ...lesson.video,
    thumbnail: lesson.video.thumbnail || lesson.flashcards?.[0]?.backImage || '',
  })),
  ...CONCEPT_VIDEOS.map((video) => ({
    pearls: [],
    thumbnail: '',
    ...video,
  })),
];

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
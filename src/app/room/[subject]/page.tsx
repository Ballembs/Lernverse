'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useAppStore } from '@/lib/store';
import { SUBJECT_ROOMS } from '@/lib/constants';
import BackButton from '@/components/ui/BackButton';
import LearningCorner from '@/components/school/LearningCorner';
import { Clock, BookOpen, CheckCircle } from 'lucide-react';
import type { Lesson } from '@/types';

// Import Class 5 Science lessons
import photosynthesisLesson from '@/content/lessons/class-5/science/photosynthesis';
import waterCycleLesson from '@/content/lessons/class-5/science/water-cycle';
import simpleMachinesLesson from '@/content/lessons/class-5/science/simple-machines';
import digestionLesson from '@/content/lessons/class-5/science/digestion';
import lightShadowsLesson from '@/content/lessons/class-5/science/light-shadows';

// Import Class 6 Science lessons
import wonderfulWorldOfScienceLesson from '@/content/lessons/class-6/science/wonderful-world-of-science';
import diversityInLivingWorldLesson from '@/content/lessons/class-6/science/diversity-in-living-world';
import mindfulEatingLesson from '@/content/lessons/class-6/science/mindful-eating';
import exploringMagnetsLesson from '@/content/lessons/class-6/science/exploring-magnets';
import measurementOfLengthLesson from '@/content/lessons/class-6/science/measurement-of-length';
import materialsAroundUsLesson from '@/content/lessons/class-6/science/materials-around-us';
import temperatureMeasurementLesson from '@/content/lessons/class-6/science/temperature-measurement';
import statesOfWaterLesson from '@/content/lessons/class-6/science/states-of-water';
import methodsOfSeparationLesson from '@/content/lessons/class-6/science/methods-of-separation';
import livingCreaturesLesson from '@/content/lessons/class-6/science/living-creatures';
import naturesTreasuresLesson from '@/content/lessons/class-6/science/natures-treasures';
import beyondEarthLesson from '@/content/lessons/class-6/science/beyond-earth';

// Import Class 6 Maths lessons
import patternsInMathematicsLesson from '@/content/lessons/class-6/maths/patterns-in-mathematics';
import linesAndAnglesLesson from '@/content/lessons/class-6/maths/lines-and-angles';
import numberPlayLesson from '@/content/lessons/class-6/maths/number-play';
import dataHandlingLesson from '@/content/lessons/class-6/maths/data-handling';
import primeTimeLesson from '@/content/lessons/class-6/maths/prime-time';
import perimeterAndAreaLesson from '@/content/lessons/class-6/maths/perimeter-and-area';
import fractionsLesson from '@/content/lessons/class-6/maths/fractions';
import playingWithConstructionsLesson from '@/content/lessons/class-6/maths/playing-with-constructions';
import symmetryLesson from '@/content/lessons/class-6/maths/symmetry';
import otherSideOfZeroLesson from '@/content/lessons/class-6/maths/other-side-of-zero';

// Import Class 6 Social Science lessons
import whatWhereHowWhenLesson from '@/content/lessons/class-6/social-science/what-where-how-when';
import huntingToFarmingLesson from '@/content/lessons/class-6/social-science/hunting-to-farming';
import earliestCitiesLesson from '@/content/lessons/class-6/social-science/earliest-cities';
import booksAndBurialsLesson from '@/content/lessons/class-6/social-science/books-and-burials';
import kingdomsAndRepublicsLesson from '@/content/lessons/class-6/social-science/kingdoms-and-republics';
import earthInSolarSystemLesson from '@/content/lessons/class-6/social-science/earth-in-solar-system';
import latitudesLongitudesLesson from '@/content/lessons/class-6/social-science/latitudes-longitudes';
import motionsOfEarthLesson from '@/content/lessons/class-6/social-science/motions-of-earth';
import mapsLesson from '@/content/lessons/class-6/social-science/maps';
import majorDomainsOfEarthLesson from '@/content/lessons/class-6/social-science/major-domains-of-earth';
import understandingDiversityLesson from '@/content/lessons/class-6/social-science/understanding-diversity';
import diversityAndDiscriminationLesson from '@/content/lessons/class-6/social-science/diversity-and-discrimination';
import whatIsGovernmentLesson from '@/content/lessons/class-6/social-science/what-is-government';
import localGovernmentLesson from '@/content/lessons/class-6/social-science/local-government';

// Import Class 6 English lessons
import partsOfSpeechLesson from '@/content/lessons/class-6/english/parts-of-speech';
import tensesLesson from '@/content/lessons/class-6/english/tenses';
import sentenceStructureLesson from '@/content/lessons/class-6/english/sentence-structure';
import punctuationLesson from '@/content/lessons/class-6/english/punctuation';
import readingComprehensionLesson from '@/content/lessons/class-6/english/reading-comprehension';
import poetryAppreciationLesson from '@/content/lessons/class-6/english/poetry-appreciation';
import storyElementsLesson from '@/content/lessons/class-6/english/story-elements';
import vocabularyBuildingLesson from '@/content/lessons/class-6/english/vocabulary-building';
import paragraphWritingLesson from '@/content/lessons/class-6/english/paragraph-writing';
import letterWritingLesson from '@/content/lessons/class-6/english/letter-writing';
import creativeWritingLesson from '@/content/lessons/class-6/english/creative-writing';
import speakingSkillsLesson from '@/content/lessons/class-6/english/speaking-skills';

const CLASS_5_SCIENCE_LESSONS: Lesson[] = [
  photosynthesisLesson,
  waterCycleLesson,
  simpleMachinesLesson,
  digestionLesson,
  lightShadowsLesson,
];

const CLASS_6_SCIENCE_LESSONS: Lesson[] = [
  wonderfulWorldOfScienceLesson,
  diversityInLivingWorldLesson,
  mindfulEatingLesson,
  exploringMagnetsLesson,
  measurementOfLengthLesson,
  materialsAroundUsLesson,
  temperatureMeasurementLesson,
  statesOfWaterLesson,
  methodsOfSeparationLesson,
  livingCreaturesLesson,
  naturesTreasuresLesson,
  beyondEarthLesson,
];

const CLASS_6_MATHS_LESSONS: Lesson[] = [
  patternsInMathematicsLesson,
  linesAndAnglesLesson,
  numberPlayLesson,
  dataHandlingLesson,
  primeTimeLesson,
  perimeterAndAreaLesson,
  fractionsLesson,
  playingWithConstructionsLesson,
  symmetryLesson,
  otherSideOfZeroLesson,
];

const CLASS_6_SOCIAL_SCIENCE_LESSONS: Lesson[] = [
  whatWhereHowWhenLesson,
  huntingToFarmingLesson,
  earliestCitiesLesson,
  booksAndBurialsLesson,
  kingdomsAndRepublicsLesson,
  earthInSolarSystemLesson,
  latitudesLongitudesLesson,
  motionsOfEarthLesson,
  mapsLesson,
  majorDomainsOfEarthLesson,
  understandingDiversityLesson,
  diversityAndDiscriminationLesson,
  whatIsGovernmentLesson,
  localGovernmentLesson,
];

const CLASS_6_ENGLISH_LESSONS: Lesson[] = [
  partsOfSpeechLesson,
  tensesLesson,
  sentenceStructureLesson,
  punctuationLesson,
  readingComprehensionLesson,
  poetryAppreciationLesson,
  storyElementsLesson,
  vocabularyBuildingLesson,
  paragraphWritingLesson,
  letterWritingLesson,
  creativeWritingLesson,
  speakingSkillsLesson,
];

function getScienceLessons(grade: string): Lesson[] {
  switch (grade) {
    case '5':
      return CLASS_5_SCIENCE_LESSONS;
    case '6':
      return CLASS_6_SCIENCE_LESSONS;
    default:
      return [];
  }
}

function getMathsLessons(grade: string): Lesson[] {
  switch (grade) {
    case '6':
      return CLASS_6_MATHS_LESSONS;
    default:
      return [];
  }
}

function getSocialScienceLessons(grade: string): Lesson[] {
  switch (grade) {
    case '6':
      return CLASS_6_SOCIAL_SCIENCE_LESSONS;
    default:
      return [];
  }
}

function getEnglishLessons(grade: string): Lesson[] {
  switch (grade) {
    case '6':
      return CLASS_6_ENGLISH_LESSONS;
    default:
      return [];
  }
}

function getLessonsForSubject(subject: string, grade: string): Lesson[] {
  switch (subject) {
    case 'science':
      return getScienceLessons(grade);
    case 'maths':
      return getMathsLessons(grade);
    case 'social-science':
      return getSocialScienceLessons(grade);
    case 'english':
      return getEnglishLessons(grade);
    default:
      return [];
  }
}

export default function SubjectRoomPage() {
  const router = useRouter();
  const params = useParams();
  const subject = params.subject as string;
  const student = useAppStore((state) => state.student);
  const [mounted, setMounted] = useState(false);
  const [activeCorner, setActiveCorner] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !student) {
      router.push('/');
    }
  }, [mounted, student, router]);

  const room = SUBJECT_ROOMS[subject];

  if (!mounted || !student) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-pulse text-4xl">📚</div>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center">
          <span className="text-6xl block mb-4">🤔</span>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Room Not Found</h2>
          <p className="text-gray-500 mb-4">This classroom doesn&apos;t exist yet.</p>
          <BackButton href="/hallway" label="Back to Hallway" />
        </div>
      </div>
    );
  }

  const lessons = getLessonsForSubject(subject, student.grade);
  const hasLessons = lessons.length > 0;

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: room.bgColor }}
    >
      {/* Header */}
      <motion.header
        className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b px-4 py-4"
        style={{ borderColor: room.color + '30' }}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-3">
            <BackButton href="/hallway" label="Hallway" />
            <span className="text-sm text-gray-500">Class {student.grade}</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-4xl">{room.emoji}</span>
            <div>
              <h1
                className="text-2xl font-bold"
                style={{ color: room.color }}
              >
                {room.name}
              </h1>
              <p className="text-sm text-gray-500">{room.description}</p>
            </div>
          </div>
        </div>
      </motion.header>

      <main className="max-w-2xl mx-auto px-4 py-6 pb-20">
        {/* Learning Corners */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="text-sm font-medium text-gray-600 mb-3">
            Learning Corners
          </h3>
          <LearningCorner
            corners={room.corners}
            color={room.color}
            activeCorner={activeCorner}
            onCornerClick={setActiveCorner}
          />
        </motion.div>

        {/* Lessons Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5" style={{ color: room.color }} />
            Available Lessons
          </h3>

          {hasLessons ? (
            <div className="space-y-4">
              {lessons.map((lesson, index) => {
                const isCompleted = student.completedLessons.includes(lesson.id);

                return (
                  <motion.div
                    key={lesson.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                  >
                    <Link href={`/room/${subject}/${lesson.id}`}>
                      <motion.div
                        className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"
                        whileHover={{ scale: 1.01, y: -2 }}
                        whileTap={{ scale: 0.99 }}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="text-xs text-gray-400 mb-1">
                              {lesson.syllabus}
                            </div>
                            <h4 className="font-bold text-gray-800 text-lg">
                              {lesson.topic}
                            </h4>
                          </div>
                          {isCompleted && (
                            <CheckCircle
                              className="w-6 h-6 text-emerald-500 flex-shrink-0"
                            />
                          )}
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {lesson.duration}
                            </span>
                            <span>{lesson.chapter}</span>
                          </div>

                          <motion.div
                            className="text-white text-sm font-medium px-4 py-2 rounded-full"
                            style={{ backgroundColor: room.color }}
                            whileHover={{ scale: 1.05 }}
                          >
                            {isCompleted ? 'Review' : 'Start'} →
                          </motion.div>
                        </div>
                      </motion.div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            /* Coming Soon for grades without content */
            <motion.div
              className="bg-white rounded-2xl p-8 text-center border border-gray-100"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <span className="text-6xl block mb-4">🚧</span>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Coming Soon!
              </h3>
              <p className="text-gray-500 mb-4">
                We&apos;re preparing amazing {room.name} lessons for Class {student.grade}.
                <br />
                Check back soon!
              </p>
              <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-medium">
                <span>🔔</span>
                <span>Launching Soon</span>
              </div>
            </motion.div>
          )}
        </motion.div>
      </main>
    </div>
  );
}

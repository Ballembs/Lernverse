'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import { SUBJECT_ROOMS } from '@/lib/constants';
import type { Lesson } from '@/types';
import BackButton from '@/components/ui/BackButton';
import ProgressBar from '@/components/ui/ProgressBar';
import XPBadge from '@/components/ui/XPBadge';
import StoryStep from '@/components/lesson/StoryStep';
import WhyWhere from '@/components/lesson/WhyWhere';
import ValueLesson from '@/components/lesson/ValueLesson';
import TryAtHome from '@/components/lesson/TryAtHome';
import LessonNav from '@/components/lesson/LessonNav';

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

const LESSONS_MAP: Record<string, Lesson> = {
  // Class 5 Science
  photosynthesis: photosynthesisLesson,
  'water-cycle': waterCycleLesson,
  'simple-machines': simpleMachinesLesson,
  digestion: digestionLesson,
  'light-shadows': lightShadowsLesson,
  // Class 6 Science
  'wonderful-world-of-science': wonderfulWorldOfScienceLesson,
  'diversity-in-living-world': diversityInLivingWorldLesson,
  'mindful-eating': mindfulEatingLesson,
  'exploring-magnets': exploringMagnetsLesson,
  'measurement-of-length': measurementOfLengthLesson,
  'materials-around-us': materialsAroundUsLesson,
  'temperature-measurement': temperatureMeasurementLesson,
  'states-of-water': statesOfWaterLesson,
  'methods-of-separation': methodsOfSeparationLesson,
  'living-creatures': livingCreaturesLesson,
  'natures-treasures': naturesTreasuresLesson,
  'beyond-earth': beyondEarthLesson,
  // Class 6 Maths
  'patterns-in-mathematics': patternsInMathematicsLesson,
  'lines-and-angles': linesAndAnglesLesson,
  'number-play': numberPlayLesson,
  'data-handling': dataHandlingLesson,
  'prime-time': primeTimeLesson,
  'perimeter-and-area': perimeterAndAreaLesson,
  'fractions': fractionsLesson,
  'playing-with-constructions': playingWithConstructionsLesson,
  'symmetry': symmetryLesson,
  'other-side-of-zero': otherSideOfZeroLesson,
  // Class 6 Social Science
  'what-where-how-when': whatWhereHowWhenLesson,
  'hunting-to-farming': huntingToFarmingLesson,
  'earliest-cities': earliestCitiesLesson,
  'books-and-burials': booksAndBurialsLesson,
  'kingdoms-and-republics': kingdomsAndRepublicsLesson,
  'earth-in-solar-system': earthInSolarSystemLesson,
  'latitudes-longitudes': latitudesLongitudesLesson,
  'motions-of-earth': motionsOfEarthLesson,
  'maps': mapsLesson,
  'major-domains-of-earth': majorDomainsOfEarthLesson,
  'understanding-diversity': understandingDiversityLesson,
  'diversity-and-discrimination': diversityAndDiscriminationLesson,
  'what-is-government': whatIsGovernmentLesson,
  'local-government': localGovernmentLesson,
  // Class 6 English
  'parts-of-speech': partsOfSpeechLesson,
  'tenses': tensesLesson,
  'sentence-structure': sentenceStructureLesson,
  'punctuation': punctuationLesson,
  'reading-comprehension': readingComprehensionLesson,
  'poetry-appreciation': poetryAppreciationLesson,
  'story-elements': storyElementsLesson,
  'vocabulary-building': vocabularyBuildingLesson,
  'paragraph-writing': paragraphWritingLesson,
  'letter-writing': letterWritingLesson,
  'creative-writing': creativeWritingLesson,
  'speaking-skills': speakingSkillsLesson,
};

type LessonView = 'story' | 'whyWhere' | 'practice';

export default function LessonPage() {
  const router = useRouter();
  const params = useParams();
  const subject = params.subject as string;
  const chapterId = params.chapterId as string;

  const student = useAppStore((state) => state.student);
  const addXP = useAppStore((state) => state.addXP);
  const completeLesson = useAppStore((state) => state.completeLesson);

  const [mounted, setMounted] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [view, setView] = useState<LessonView>('story');
  const [xpGained, setXpGained] = useState(0);
  const [showXPPopup, setShowXPPopup] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !student) {
      router.push('/');
    }
  }, [mounted, student, router]);

  const lesson = LESSONS_MAP[chapterId];
  const room = SUBJECT_ROOMS[subject];

  if (!mounted || !student) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-pulse text-4xl">📖</div>
      </div>
    );
  }

  if (!lesson || !room) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center">
          <span className="text-6xl block mb-4">📚</span>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Lesson Not Found</h2>
          <p className="text-gray-500 mb-4">This lesson doesn&apos;t exist yet.</p>
          <BackButton href={`/room/${subject}`} label="Back to Room" />
        </div>
      </div>
    );
  }

  const totalSteps = lesson.story.length;
  const isLastStep = currentStep === totalSteps - 1;

  const awardXP = (amount: number) => {
    addXP(amount);
    setXpGained((prev) => prev + amount);
    setShowXPPopup(true);
    setTimeout(() => setShowXPPopup(false), 1500);
  };

  const handleNext = () => {
    if (view === 'story') {
      if (!isLastStep) {
        setCurrentStep((prev) => prev + 1);
        awardXP(5);
      } else {
        setView('whyWhere');
        awardXP(15);
      }
    }
  };

  const handleBack = () => {
    if (view === 'story' && currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    } else if (view === 'whyWhere') {
      setView('story');
      setCurrentStep(totalSteps - 1);
    } else if (view === 'practice') {
      setView('whyWhere');
    }
  };

  const handleGoToQuiz = () => {
    completeLesson(lesson.id);
    router.push(`/quiz/${chapterId}`);
  };

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: room.bgColor }}
    >
      {/* XP Popup */}
      <AnimatePresence>
        {showXPPopup && (
          <motion.div
            className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50"
            initial={{ y: -20, opacity: 0, scale: 0.8 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -20, opacity: 0 }}
          >
            <XPBadge xp={xpGained} size="lg" showAnimation />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <motion.header
        className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-100 px-4 py-3"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-2">
            <BackButton href={`/room/${subject}`} label="Exit" />
            <div className="text-xs text-gray-500">
              {lesson.syllabus}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <h1 className="font-bold text-gray-800 text-lg truncate mr-4">
              {lesson.topic}
            </h1>
            {view === 'story' && (
              <span className="text-sm text-gray-500 flex-shrink-0">
                {currentStep + 1}/{totalSteps}
              </span>
            )}
          </div>

          {/* Progress bar for story view */}
          {view === 'story' && (
            <div className="mt-3">
              <ProgressBar
                current={currentStep + 1}
                total={totalSteps}
                color={`bg-[${room.color}]`}
                height="sm"
              />
            </div>
          )}
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 py-6 pb-32">
        <AnimatePresence mode="wait">
          {view === 'story' && (
            <motion.div
              key="story"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <StoryStep
                step={lesson.story[currentStep]}
                stepIndex={currentStep}
              />
            </motion.div>
          )}

          {view === 'whyWhere' && (
            <motion.div
              key="whyWhere"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="space-y-6"
            >
              <WhyWhere lesson={lesson} />
              <ValueLesson value={lesson.value} />
            </motion.div>
          )}

          {view === 'practice' && (
            <motion.div
              key="practice"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <TryAtHome experiment={lesson.practiceAtHome} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <motion.div
        className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-100 px-4 py-4"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <div className="max-w-2xl mx-auto">
          {view === 'story' && (
            <LessonNav
              onBack={handleBack}
              onNext={handleNext}
              backLabel="Back"
              nextLabel={isLastStep ? 'Why & Where? 🌍' : 'Continue'}
              backDisabled={currentStep === 0}
              nextVariant={isLastStep ? 'success' : 'primary'}
            />
          )}

          {view === 'whyWhere' && (
            <div className="flex gap-3">
              <motion.button
                onClick={handleBack}
                className="flex-1 py-3 px-4 bg-gray-100 text-gray-700 rounded-xl font-medium"
                whileTap={{ scale: 0.95 }}
              >
                ← Story
              </motion.button>
              <motion.button
                onClick={() => setView('practice')}
                className="flex-1 py-3 px-4 bg-amber-500 text-white rounded-xl font-semibold"
                whileTap={{ scale: 0.95 }}
              >
                Try at Home 🔬
              </motion.button>
              <motion.button
                onClick={handleGoToQuiz}
                className="flex-1 py-3 px-4 bg-indigo-600 text-white rounded-xl font-semibold"
                whileTap={{ scale: 0.95 }}
              >
                Quick Quiz 📝
              </motion.button>
            </div>
          )}

          {view === 'practice' && (
            <div className="flex gap-3">
              <motion.button
                onClick={handleBack}
                className="flex-1 py-3 px-4 bg-gray-100 text-gray-700 rounded-xl font-medium"
                whileTap={{ scale: 0.95 }}
              >
                ← Back
              </motion.button>
              <motion.button
                onClick={handleGoToQuiz}
                className="flex-2 py-3 px-6 bg-indigo-600 text-white rounded-xl font-semibold"
                whileTap={{ scale: 0.95 }}
              >
                Take the Quiz →
              </motion.button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

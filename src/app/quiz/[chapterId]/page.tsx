'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import type { Lesson } from '@/types';
import BackButton from '@/components/ui/BackButton';
import ProgressBar from '@/components/ui/ProgressBar';
import QuizQuestion from '@/components/quiz/QuizQuestion';
import QuizResults from '@/components/quiz/QuizResults';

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

export default function QuizPage() {
  const router = useRouter();
  const params = useParams();
  const chapterId = params.chapterId as string;

  const student = useAppStore((state) => state.student);
  const addXP = useAppStore((state) => state.addXP);
  const saveQuizScore = useAppStore((state) => state.saveQuizScore);

  const [mounted, setMounted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [xpEarned, setXpEarned] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !student) {
      router.push('/');
    }
  }, [mounted, student, router]);

  const lesson = LESSONS_MAP[chapterId];

  if (!mounted || !student) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="animate-pulse text-4xl">📝</div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center">
          <span className="text-6xl block mb-4">📝</span>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Quiz Not Found</h2>
          <p className="text-gray-500 mb-4">This quiz doesn&apos;t exist yet.</p>
          <BackButton href="/hallway" label="Back to Hallway" />
        </div>
      </div>
    );
  }

  const questions = lesson.quiz;
  const totalQuestions = questions.length;
  const currentQ = questions[currentQuestion];

  const handleSelectAnswer = (index: number) => {
    if (showResult) return;

    setSelectedAnswer(index);
    setShowResult(true);

    const isCorrect = index === currentQ.correctIndex;
    if (isCorrect) {
      setScore((prev) => prev + 1);
      addXP(10);
      setXpEarned((prev) => prev + 10);
    }

    // Auto-advance after delay
    setTimeout(() => {
      if (currentQuestion < totalQuestions - 1) {
        setCurrentQuestion((prev) => prev + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        // Quiz complete
        const finalScore = isCorrect ? score + 1 : score;
        saveQuizScore(lesson.id, finalScore);
        setIsComplete(true);
      }
    }, 2000);
  };

  if (isComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <QuizResults
            score={score}
            totalQuestions={totalQuestions}
            xpEarned={xpEarned}
            lessonTitle={lesson.topic}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <motion.header
        className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 px-4 py-3"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl">📝</span>
              <h1 className="font-bold text-gray-800">Quiz Time!</h1>
            </div>
            <span className="text-sm text-gray-500">
              {lesson.topic}
            </span>
          </div>

          <ProgressBar
            current={currentQuestion + 1}
            total={totalQuestions}
            color="bg-indigo-500"
            height="sm"
          />
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
          >
            <QuizQuestion
              question={currentQ}
              questionNumber={currentQuestion + 1}
              totalQuestions={totalQuestions}
              selectedAnswer={selectedAnswer}
              onSelectAnswer={handleSelectAnswer}
              showResult={showResult}
            />
          </motion.div>
        </AnimatePresence>

        {/* Hint text */}
        {!showResult && (
          <motion.p
            className="text-center text-gray-400 text-sm mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Tap on your answer to select it
          </motion.p>
        )}
      </main>
    </div>
  );
}

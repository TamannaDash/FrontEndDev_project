"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const questions = [
  {
    id: 1,
    question: "What sound does a cat make?",
    options: ["Bhau-Bhau", "Meow-Meow", "Oink-Oink"],
    correctAnswer: "Meow-Meow",
  },
  {
    id: 2,
    question: "What would you probably find in your fridge?",
    options: ["Shoes", "Ice Cream", "Books"],
    correctAnswer: "Ice Cream",
  },
  {
    id: 3,
    question: "What color are bananas?",
    options: ["Blue", "Yellow", "Red"],
    correctAnswer: "Yellow",
  },
  {
    id: 4,
    question: "How many stars are in the sky?",
    options: ["Two", "Infinite", "One Hundred"],
    correctAnswer: "Infinite",
  },
];

function Counter({ value }: { value: number }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    // Wait 1 second before starting the animation
    const timer = setTimeout(() => {
      const controls = animate(count, value, {
        duration: 2,
        ease: "easeOut",
      });

      const unsubscribe = rounded.on("change", (latest) => {
        setDisplayValue(latest);
      });

      return () => {
        controls.stop();
        unsubscribe();
      };
    }, 1000); // 1 second delay

    return () => clearTimeout(timer);
  }, [value, count, rounded]);

  return <>{displayValue}</>;
}

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  const handleAnswerSelect = (answer: string) => {
    setSelectedAnswers({ ...selectedAnswers, [currentQuestion]: answer });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    let finalScore = 0;
    questions.forEach((q, index) => {
      if (selectedAnswers[index] === q.correctAnswer) {
        finalScore++;
      }
    });
    setScore(finalScore);
    setShowResults(true);
  };

  const handleStartAgain = () => {
    setCurrentQuestion(0);
    setSelectedAnswers({});
    setShowResults(false);
    setScore(0);
  };

  if (showResults) {
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl p-16 text-center max-w-2xl w-full shadow-2xl"
        >
          <p className="text-gray-700 text-sm mb-4">Keep Learning!</p>
          <h1 className="quiz-title text-5xl mb-8">Your Final score is</h1>
          <motion.div
            className="text-[120px] font-bold text-cyan-700 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Counter value={percentage} />
            <span className="text-6xl">%</span>
          </motion.div>
          <button
            onClick={handleStartAgain}
            className="px-8 py-3 rounded-lg bg-cyan-100 hover:bg-cyan-200 transition-colors font-medium"
          >
            Start Again
          </button>
        </motion.div>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];
  const isLastQuestion = currentQuestion === questions.length - 1;

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-[2rem] p-12 max-w-3xl w-full relative"
        style={{ border: "3px solid #A5D6F0", boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)" }}
      >
        {/* Best of Luck Mascot - Only on first question */}
        {currentQuestion === 0 && (
          <motion.div
            className="absolute left-4 bottom-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative flex flex-col items-start">
              <motion.div
                className="bg-white rounded-xl px-3 py-2 shadow-md mb-2 border border-gray-200"
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <p className="text-xs font-medium whitespace-nowrap">Best of Luck!</p>
              </motion.div>
              <img
                src="/paw.gif"
                alt="Waving paw"
                className="w-16 h-16 object-contain"
              />
            </div>
          </motion.div>
        )}

        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="quiz-title text-5xl mb-2">Test Your Knowledge</h1>
          <p className="text-sm text-gray-700">Answer all questions to see your results</p>
        </div>

        {/* Progress Indicators */}
        <div className="flex justify-center gap-2 mb-8">
          {questions.map((_, index) => (
            <div
              key={index}
              className={`h-1 rounded-full transition-colors ${index <= currentQuestion ? "bg-gray-800 w-20" : "bg-gray-300 w-20"
                }`}
            />
          ))}
        </div>

        {/* Question */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="bg-cyan-100 rounded-lg p-4 mb-6">
              <p className="text-gray-800 font-medium">
                {currentQ.id}. {currentQ.question}
              </p>
            </div>

            {/* Answer Options */}
            <div className="space-y-4 mb-8">
              {currentQ.options.map((option) => (
                <button
                  key={option}
                  onClick={() => handleAnswerSelect(option)}
                  className={`w-full p-4 rounded-lg text-left font-medium transition-all ${selectedAnswers[currentQuestion] === option
                    ? "bg-cyan-200 border-2 border-cyan-400"
                    : "bg-gray-100 hover:bg-gray-200 border-2 border-transparent"
                    }`}
                >
                  {option}
                </button>
              ))}
            </div>

            {/* Navigation */}
            <div className="flex justify-end gap-2">
              {currentQuestion > 0 && (
                <button
                  onClick={handleBack}
                  className="p-2 rounded-lg bg-cyan-100 hover:bg-cyan-200 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}
              {isLastQuestion ? (
                <button
                  onClick={handleSubmit}
                  disabled={!selectedAnswers[currentQuestion]}
                  className="px-6 py-2 rounded-lg bg-cyan-100 hover:bg-cyan-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                >
                  Submit
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  disabled={!selectedAnswers[currentQuestion]}
                  className="p-2 rounded-lg bg-cyan-100 hover:bg-cyan-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

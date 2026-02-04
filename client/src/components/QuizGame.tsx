import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { QuizQuestion } from '@/lib/data';
import { getSoundEffectById } from '@/lib/audioData';
import { useSoundEffects } from '@/hooks/useAudio';
import { CheckCircle, XCircle } from 'lucide-react';
import { useState } from 'react';
import ProgressBar from './ProgressBar';

interface QuizGameProps {
  questions: QuizQuestion[];
  onComplete: (score: number, totalQuestions: number) => void;
}

export default function QuizGame({ questions, onComplete }: QuizGameProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const { playEffect } = useSoundEffects();
  const correctSfx = getSoundEffectById('sfx_correct_answer');
  const wrongSfx = getSoundEffectById('sfx_wrong_answer');
  const levelCompleteSfx = getSoundEffectById('sfx_level_complete');

  const currentQuestion = questions[currentQuestionIndex];
  const isAnswerCorrect = selectedAnswer === currentQuestion.correctAnswer;
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  const handleAnswerClick = (answer: string) => {
    if (!showFeedback) {
      setSelectedAnswer(answer);
      setShowFeedback(true);

      if (answer === currentQuestion.correctAnswer) {
        setScore(score + 10);
        if (correctSfx) {
          playEffect(correctSfx.url);
        }
      } else {
        if (wrongSfx) {
          playEffect(wrongSfx.url);
        }
      }
    }
  };

  const handleNext = () => {
    if (isLastQuestion) {
      onComplete(score + (isAnswerCorrect ? 10 : 0), questions.length);
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6">
      {/* Progress Bar */}
      <ProgressBar
        current={currentQuestionIndex + 1}
        total={questions.length}
        label="Quiz Progress"
        color="blue"
      />

      {/* Score Display */}
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600">Current Score</p>
        <p className="text-3xl font-bold text-blue-600">
          {score + (showFeedback && isAnswerCorrect ? 10 : 0)}
        </p>
      </div>

      {/* Question Card */}
      <Card className="mt-8 p-8 bg-gradient-to-br from-purple-50 to-blue-50">
        {/* Question Image */}
        {currentQuestion.imageUrl && (
          <div className="mb-6 flex justify-center">
            <img
              src={currentQuestion.imageUrl}
              alt="Question"
              className="w-40 h-40 object-cover rounded-lg"
            />
          </div>
        )}

        {/* Question Text */}
        <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
          {currentQuestion.question}
        </h2>

        {/* Options */}
        <div className="grid grid-cols-1 gap-4 mb-8">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerClick(option)}
              disabled={showFeedback}
              className={`
                p-4 rounded-lg font-semibold text-lg transition-all
                ${
                  selectedAnswer === option
                    ? isAnswerCorrect
                      ? 'bg-green-500 text-white ring-4 ring-green-300'
                      : 'bg-red-500 text-white ring-4 ring-red-300'
                    : 'bg-white text-gray-800 border-2 border-gray-300 hover:border-blue-500'
                }
                ${showFeedback ? 'cursor-not-allowed' : 'cursor-pointer'}
              `}
            >
              <div className="flex items-center justify-between">
                <span>{option}</span>
                {selectedAnswer === option && (
                  isAnswerCorrect ? (
                    <CheckCircle size={24} />
                  ) : (
                    <XCircle size={24} />
                  )
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Feedback */}
        {showFeedback && (
          <div
            className={`
              p-4 rounded-lg mb-6 text-sm
              ${
                isAnswerCorrect
                  ? 'bg-green-100 text-green-800 border-2 border-green-300'
                  : 'bg-red-100 text-red-800 border-2 border-red-300'
              }
            `}
          >
            <p className="font-semibold mb-2">
              {isAnswerCorrect ? '✓ Correct!' : '✗ Incorrect'}
            </p>
            <p>{currentQuestion.explanation}</p>
          </div>
        )}

        {/* Next Button */}
        {showFeedback && (
          <Button
            onClick={handleNext}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3"
          >
            {isLastQuestion ? 'See Results' : 'Next Question'}
          </Button>
        )}
      </Card>
    </div>
  );
}

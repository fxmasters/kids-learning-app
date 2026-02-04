import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import QuizGame from '@/components/QuizGame';
import { quizQuestions } from '@/lib/data';
import { ArrowLeft } from 'lucide-react';
import { useLocation } from 'wouter';
import { useState } from 'react';

export default function Quizzes() {
  const [, setLocation] = useLocation();
  const [gameActive, setGameActive] = useState(false);
  const [finalScore, setFinalScore] = useState<{ score: number; total: number } | null>(null);

  const handleQuizComplete = (score: number, total: number) => {
    setFinalScore({ score, total });
    setGameActive(false);
  };

  const handleStartQuiz = () => {
    setGameActive(true);
    setFinalScore(null);
  };

  const handleRestart = () => {
    handleStartQuiz();
  };

  if (gameActive) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 p-6">
        <Button
          variant="outline"
          onClick={() => setLocation('/')}
          className="mb-6"
        >
          <ArrowLeft size={20} /> Back to Home
        </Button>
        <QuizGame questions={quizQuestions} onComplete={handleQuizComplete} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 p-6">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <Button
          variant="outline"
          onClick={() => setLocation('/')}
          className="mb-6"
        >
          <ArrowLeft size={20} /> Back to Home
        </Button>

        <h1 className="text-4xl font-bold text-gray-800 mb-4">❓ Quiz Time!</h1>
        <p className="text-lg text-gray-700">
          Test your knowledge with fun and engaging quizzes!
        </p>
      </div>

      {/* Results Screen */}
      {finalScore && (
        <div className="max-w-2xl mx-auto mb-12">
          <Card className="p-12 bg-gradient-to-br from-green-100 to-blue-100 text-center rounded-2xl">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">🎉 Quiz Complete!</h2>
            <p className="text-6xl font-bold text-blue-600 mb-4">
              {finalScore.score}
            </p>
            <p className="text-2xl text-gray-700 mb-8">
              out of {finalScore.total * 10} points
            </p>

            <div className="mb-8">
              <p className="text-lg text-gray-700">
                {finalScore.score >= 40
                  ? '🌟 Excellent! You\'re a quiz master!'
                  : finalScore.score >= 30
                  ? '👍 Great job! Keep practicing!'
                  : '💪 Good effort! Try again!'}
              </p>
            </div>

            <div className="flex gap-4 justify-center">
              <Button
                onClick={handleRestart}
                className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8"
              >
                Try Again
              </Button>
              <Button
                onClick={() => setLocation('/')}
                variant="outline"
                className="font-bold py-3 px-8"
              >
                Back to Home
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Quiz Selection */}
      {!finalScore && (
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <Card className="p-8 bg-gradient-to-br from-blue-400 to-blue-600 text-white rounded-2xl cursor-pointer hover:shadow-2xl transition-all">
              <h3 className="text-2xl font-bold mb-4">Easy Mode</h3>
              <p className="mb-6 text-blue-100">
                5 questions about alphabets and fruits. Perfect for beginners!
              </p>
              <Button
                onClick={handleStartQuiz}
                className="w-full bg-white text-blue-600 hover:bg-gray-100 font-bold"
              >
                Start Easy Quiz →
              </Button>
            </Card>

            <Card className="p-8 bg-gradient-to-br from-purple-400 to-purple-600 text-white rounded-2xl cursor-pointer hover:shadow-2xl transition-all">
              <h3 className="text-2xl font-bold mb-4">Challenge Mode</h3>
              <p className="mb-6 text-purple-100">
                Mix of alphabets, fruits, and animals. Test your skills!
              </p>
              <Button
                onClick={handleStartQuiz}
                className="w-full bg-white text-purple-600 hover:bg-gray-100 font-bold"
              >
                Start Challenge →
              </Button>
            </Card>
          </div>

          {/* Quiz Stats */}
          <Card className="p-8 bg-white rounded-2xl">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">📊 Quiz Statistics</h3>
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <p className="text-4xl font-bold text-blue-600">5</p>
                <p className="text-gray-600">Questions per Quiz</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-purple-600">10</p>
                <p className="text-gray-600">Points per Question</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-green-600">50</p>
                <p className="text-gray-600">Max Score</p>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

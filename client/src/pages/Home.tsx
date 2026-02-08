import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { BookOpen, Gamepad2, Lightbulb, Zap, ArrowLeft } from 'lucide-react';
import { useLocation } from 'wouter';
import { useState } from 'react';
import Tutorial, { TutorialStep } from '@/components/Tutorial';

const tutorialSteps: TutorialStep[] = [
  {
    id: 'welcome',
    title: '🎉 Welcome to Kids Learning!',
    description: 'Learn alphabets, fruits, and animals through fun interactive games!',
    action: 'Tap to continue →',
  },
  {
    id: 'navigation',
    title: '📚 How to Navigate',
    description: 'Use the menu buttons below to explore different learning modules.',
    action: 'Choose a category to get started!',
  },
  {
    id: 'games',
    title: '🎮 Play & Learn',
    description: 'Try quizzes, flashcards, and matching games to master new skills!',
    action: 'Ready to learn? Let\'s go! →',
  },
];

export default function Home() {
  const [, setLocation] = useLocation();
  const [showTutorial, setShowTutorial] = useState(true);
  const [tutorialsCompleted, setTutorialsCompleted] = useState(false);

  const handleTutorialComplete = () => {
    setShowTutorial(false);
    setTutorialsCompleted(true);
  };

  const handleTutorialSkip = () => {
    setShowTutorial(false);
    setTutorialsCompleted(true);
  };

  const modules = [
    {
      id: 'alphabets',
      title: 'Alphabets',
      description: 'Learn letters with cute animals',
      icon: BookOpen,
      color: 'from-blue-400 to-blue-600',
      emoji: '🔤',
    },
    {
      id: 'fruits',
      title: 'Fruits',
      description: 'Discover colorful fruits',
      icon: Lightbulb,
      color: 'from-orange-400 to-orange-600',
      emoji: '🍎',
    },
    {
      id: 'animals',
      title: 'Animals',
      description: 'Meet amazing animals',
      icon: Zap,
      color: 'from-green-400 to-green-600',
      emoji: '🦁',
    },
    {
      id: 'quizzes',
      title: 'Quizzes',
      description: 'Test your knowledge',
      icon: Gamepad2,
      color: 'from-purple-400 to-purple-600',
      emoji: '❓',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Back Button */}
      <div className="p-4">
        <Button
          onClick={() => setLocation('/')}
          variant="outline"
          className="flex items-center gap-2"
        >
          <ArrowLeft size={20} />
          Back to Start
        </Button>
      </div>

      {/* Tutorial Overlay */}
      {showTutorial && (
        <Tutorial
          steps={tutorialSteps}
          onComplete={handleTutorialComplete}
          onSkip={handleTutorialSkip}
        />
      )}

      {/* Header */}
      <div className="max-w-6xl mx-auto mb-12">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-2">
            3D Kids Learning
          </h1>
          <p className="text-xl text-gray-700">Learn, Play, and Grow! 🌟</p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <Card className="p-4 bg-white shadow-lg">
            <p className="text-sm text-gray-600">Total Points</p>
            <p className="text-3xl font-bold text-blue-600">0</p>
          </Card>
          <Card className="p-4 bg-white shadow-lg">
            <p className="text-sm text-gray-600">Current Streak</p>
            <p className="text-3xl font-bold text-orange-600">0</p>
          </Card>
          <Card className="p-4 bg-white shadow-lg">
            <p className="text-sm text-gray-600">Badges Earned</p>
            <p className="text-3xl font-bold text-purple-600">0</p>
          </Card>
        </div>
      </div>

      {/* Learning Modules Grid */}
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Choose Your Learning Path
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {modules.map((module) => {
            const Icon = module.icon;
            return (
              <Card
                key={module.id}
                className={`
                  bg-gradient-to-br ${module.color} p-6 rounded-2xl
                  cursor-pointer transition-all duration-300
                  hover:shadow-2xl hover:scale-105 transform
                  text-white
                `}
                onClick={() => setLocation(`/${module.id}`)}
              >
                <div className="text-5xl mb-4">{module.emoji}</div>
                <h3 className="text-2xl font-bold mb-2">{module.title}</h3>
                <p className="text-sm text-white text-opacity-90 mb-4">
                  {module.description}
                </p>
                <Button
                  className="w-full bg-white text-gray-800 hover:bg-gray-100 font-bold"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLocation(`/${module.id}`);
                  }}
                >
                  Start →
                </Button>
              </Card>
            );
          })}
        </div>

        {/* Flashcards Module */}
        <div className="mb-12">
          <Card className="bg-gradient-to-br from-pink-400 to-red-500 p-8 rounded-2xl text-white">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-3xl font-bold mb-2">📇 Flashcards</h3>
                <p className="text-lg text-white text-opacity-90">
                  Master content with interactive flashcard decks
                </p>
              </div>
              <Button
                className="bg-white text-red-500 hover:bg-gray-100 font-bold px-8 py-3"
                onClick={() => setLocation('/flashcards')}
              >
                Practice Now →
              </Button>
            </div>
          </Card>
        </div>

        {/* Achievement Section */}
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">🏆 Your Achievements</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['First Steps', 'Quick Learner', 'Quiz Master', 'Streak King'].map((badge) => (
              <Card key={badge} className="p-4 bg-white shadow-lg opacity-50">
                <p className="text-3xl mb-2">🔒</p>
                <p className="text-sm font-semibold text-gray-700">{badge}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Tutorial Restart Button */}
        {tutorialsCompleted && (
          <div className="text-center">
            <Button
              variant="outline"
              onClick={() => setShowTutorial(true)}
              className="text-gray-700"
            >
              📖 View Tutorial Again
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

import { Button } from '@/components/ui/button';
import { useParallaxEffect } from '@/hooks/useGyroscope';
import { useLocation } from 'wouter';
import { useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const BACKGROUND_IMAGE = 'https://files.manuscdn.com/user_upload_by_module/session_file/310519663310082977/nXGePHmYRtwNrsMv.png';

// Character positions for corners
const CHARACTERS = [
  {
    id: 'stem_inventor',
    name: 'STEM Inventor',
    emoji: '🧪',
    position: 'top-left',
    className: 'top-4 left-4 md:top-8 md:left-8',
  },
  {
    id: 'elephant',
    name: 'Alphabet Elephant',
    emoji: '🐘',
    position: 'top-right',
    className: 'top-4 right-4 md:top-8 md:right-8',
  },
  {
    id: 'explorer',
    name: 'Nature Explorer',
    emoji: '🔍',
    position: 'bottom-left',
    className: 'bottom-4 left-4 md:bottom-8 md:left-8',
  },
  {
    id: 'giraffe',
    name: 'Alphabet Giraffe',
    emoji: '🦒',
    position: 'bottom-right',
    className: 'bottom-4 right-4 md:bottom-8 md:right-8',
  },
];

export default function StartScreen() {
  const [, setLocation] = useLocation();
  const parallaxOffset = useParallaxEffect(20);
  const [isMuted, setIsMuted] = useState(false);
  const [showCharacterLabels, setShowCharacterLabels] = useState(false);

  useEffect(() => {
    // Auto-hide character labels after 3 seconds
    if (showCharacterLabels) {
      const timer = setTimeout(() => setShowCharacterLabels(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showCharacterLabels]);

  const handleStartLearning = () => {
    setLocation('/home');
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Animated Blurred Background */}
      <div
        className="absolute inset-0 transition-transform duration-75 ease-out"
        style={{
          backgroundImage: `url('${BACKGROUND_IMAGE}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          filter: 'blur(8px) brightness(0.95)',
          transform: `translate(${parallaxOffset.x * 2}px, ${parallaxOffset.y * 2}px) scale(1.05)`,
        }}
      />

      {/* Gradient Overlay - Multi-color vibrant gradient */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background: `linear-gradient(135deg, 
            rgba(99, 102, 241, 0.3) 0%,
            rgba(139, 92, 246, 0.25) 25%,
            rgba(236, 72, 153, 0.2) 50%,
            rgba(59, 130, 246, 0.25) 75%,
            rgba(34, 197, 94, 0.3) 100%)`,
          backdropFilter: 'blur(2px)',
        }}
      />

      {/* Character Corners - Animated */}
      {CHARACTERS.map((char, index) => (
        <div
          key={char.id}
          className={`absolute ${char.className} transition-all duration-300 hover:scale-110 cursor-pointer z-20`}
          onClick={() => setShowCharacterLabels(!showCharacterLabels)}
          style={{
            animation: `float-${index} 3s ease-in-out infinite`,
            animationDelay: `${index * 0.5}s`,
          }}
        >
          {/* Character Badge */}
          <div className="relative group">
            <div className="text-5xl md:text-6xl drop-shadow-lg hover:drop-shadow-xl transition-all">
              {char.emoji}
            </div>
            
            {/* Character Label - Appears on hover or after tap */}
            {showCharacterLabels && (
              <div className="absolute bg-white rounded-lg px-3 py-1 text-xs font-bold text-gray-800 whitespace-nowrap shadow-lg -bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                {char.name}
              </div>
            )}

            {/* Glow Effect */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-yellow-300 to-orange-300 opacity-0 group-hover:opacity-30 blur-xl transition-opacity" />
          </div>
        </div>
      ))}

      {/* Main Content - Center */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center z-10 px-6"
        style={{
          transform: `translate(${parallaxOffset.x * 0.5}px, ${parallaxOffset.y * 0.5}px)`,
        }}
      >
        {/* Title with 3D effect */}
        <div className="text-center mb-8 md:mb-12">
          <h1
            className="text-5xl md:text-7xl font-black mb-2 drop-shadow-lg"
            style={{
              background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FF6B6B 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
              filter: 'drop-shadow(2px 2px 4px rgba(0, 0, 0, 0.2))',
            }}
          >
            🎮 Kids Learning
          </h1>
          <p className="text-xl md:text-2xl text-white font-bold drop-shadow-lg">
            Learn Alphabets, Fruits & Animals
          </p>
        </div>

        {/* Main Action Button */}
        <Button
          onClick={handleStartLearning}
          className="mb-6 px-8 py-6 md:px-12 md:py-8 text-lg md:text-2xl font-bold rounded-full
            bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600
            text-white shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300
            border-4 border-white"
        >
          ✨ Start Learning ✨
        </Button>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 md:gap-8 mt-8 md:mt-12">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 md:p-6 text-center border-2 border-white border-opacity-30 hover:bg-opacity-30 transition-all">
            <div className="text-3xl md:text-4xl font-bold text-yellow-300">26</div>
            <div className="text-xs md:text-sm text-white font-semibold mt-2">Alphabets</div>
          </div>
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 md:p-6 text-center border-2 border-white border-opacity-30 hover:bg-opacity-30 transition-all">
            <div className="text-3xl md:text-4xl font-bold text-green-300">20+</div>
            <div className="text-xs md:text-sm text-white font-semibold mt-2">Fruits</div>
          </div>
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-4 md:p-6 text-center border-2 border-white border-opacity-30 hover:bg-opacity-30 transition-all">
            <div className="text-3xl md:text-4xl font-bold text-blue-300">20+</div>
            <div className="text-xs md:text-sm text-white font-semibold mt-2">Animals</div>
          </div>
        </div>

        {/* Features List */}
        <div className="mt-8 md:mt-12 grid grid-cols-2 gap-3 md:gap-4 max-w-md">
          <div className="flex items-center gap-2 bg-white bg-opacity-15 backdrop-blur-md rounded-lg px-3 md:px-4 py-2 md:py-3 border border-white border-opacity-20">
            <span className="text-lg md:text-xl">🎮</span>
            <span className="text-xs md:text-sm text-white font-semibold">Interactive Games</span>
          </div>
          <div className="flex items-center gap-2 bg-white bg-opacity-15 backdrop-blur-md rounded-lg px-3 md:px-4 py-2 md:py-3 border border-white border-opacity-20">
            <span className="text-lg md:text-xl">🎤</span>
            <span className="text-xs md:text-sm text-white font-semibold">Voice Guidance</span>
          </div>
          <div className="flex items-center gap-2 bg-white bg-opacity-15 backdrop-blur-md rounded-lg px-3 md:px-4 py-2 md:py-3 border border-white border-opacity-20">
            <span className="text-lg md:text-xl">📊</span>
            <span className="text-xs md:text-sm text-white font-semibold">Progress Tracking</span>
          </div>
          <div className="flex items-center gap-2 bg-white bg-opacity-15 backdrop-blur-md rounded-lg px-3 md:px-4 py-2 md:py-3 border border-white border-opacity-20">
            <span className="text-lg md:text-xl">🏆</span>
            <span className="text-xs md:text-sm text-white font-semibold">Achievements</span>
          </div>
        </div>
      </div>

      {/* Mute Button - Top Right */}
      <button
        onClick={() => setIsMuted(!isMuted)}
        className="absolute top-4 right-4 md:top-8 md:right-8 z-30 bg-white bg-opacity-20 backdrop-blur-md 
          hover:bg-opacity-30 text-white p-3 rounded-full border-2 border-white border-opacity-30
          transition-all duration-300 hover:scale-110"
      >
        {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
      </button>

      {/* Tap to See Characters Hint */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20 text-center">
        <p className="text-white text-xs md:text-sm font-semibold drop-shadow-lg opacity-75 hover:opacity-100 transition-opacity">
          💡 Tap corners to see characters
        </p>
      </div>

      {/* Floating Animation Styles */}
      <style>{`
        @keyframes float-0 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(5deg); }
        }
        @keyframes float-1 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(-5deg); }
        }
        @keyframes float-2 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-18px) rotate(-3deg); }
        }
        @keyframes float-3 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-14px) rotate(4deg); }
        }
      `}</style>
    </div>
  );
}

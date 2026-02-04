import { Card } from '@/components/ui/card';
import { LearningItem } from '@/lib/data';
import { Volume2 } from 'lucide-react';
import { useState } from 'react';

interface CharacterCardProps {
  item: LearningItem;
  isSelected?: boolean;
  onClick?: () => void;
  showSound?: boolean;
}

export default function CharacterCard({
  item,
  isSelected = false,
  onClick,
  showSound = true,
}: CharacterCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlaySound = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsPlaying(true);
    // Simulate sound playing
    setTimeout(() => setIsPlaying(false), 1000);
  };

  return (
    <Card
      onClick={onClick}
      className={`
        relative overflow-hidden cursor-pointer transition-all duration-300
        ${isSelected 
          ? 'ring-4 ring-blue-500 scale-105 shadow-lg' 
          : 'hover:shadow-lg hover:scale-102'
        }
        bg-gradient-to-br from-purple-100 to-blue-100
        p-6 rounded-2xl
      `}
    >
      {/* Character Image */}
      <div className="flex justify-center mb-4">
        <img
          src={item.imageUrl}
          alt={item.name}
          className="w-32 h-32 object-cover rounded-xl shadow-md"
        />
      </div>

      {/* Character Name */}
      <h3 className="text-center text-xl font-bold text-gray-800 mb-2">
        {item.displayName}
      </h3>

      {/* Description */}
      <p className="text-center text-sm text-gray-600 mb-4">
        {item.description}
      </p>

      {/* Fun Fact */}
      {item.funFact && (
        <div className="bg-yellow-100 rounded-lg p-3 mb-4">
          <p className="text-xs text-yellow-800">
            <span className="font-bold">💡 Fun Fact:</span> {item.funFact}
          </p>
        </div>
      )}

      {/* Sound Button */}
      {showSound && item.soundUrl && (
        <button
          onClick={handlePlaySound}
          className={`
            w-full py-2 rounded-lg font-semibold transition-all
            flex items-center justify-center gap-2
            ${isPlaying
              ? 'bg-blue-500 text-white'
              : 'bg-blue-400 text-white hover:bg-blue-500'
            }
          `}
        >
          <Volume2 size={20} />
          {isPlaying ? 'Playing...' : 'Play Sound'}
        </button>
      )}
    </Card>
  );
}

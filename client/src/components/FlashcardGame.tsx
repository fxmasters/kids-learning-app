import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { LearningItem } from '@/lib/data';
import { ChevronLeft, ChevronRight, RotateCw } from 'lucide-react';
import { useState } from 'react';
import ProgressBar from './ProgressBar';

interface FlashcardGameProps {
  items: LearningItem[];
  onComplete: () => void;
}

export default function FlashcardGame({ items, onComplete }: FlashcardGameProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [masteredCards, setMasteredCards] = useState<string[]>([]);

  const currentItem = items[currentIndex];
  const isMastered = masteredCards.includes(currentItem.id);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleMastered = () => {
    setMasteredCards([...masteredCards, currentItem.id]);
    handleNext();
  };

  const handleNext = () => {
    if (currentIndex < items.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    } else {
      onComplete();
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsFlipped(false);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setMasteredCards([]);
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6">
      {/* Progress Bar */}
      <ProgressBar
        current={currentIndex + 1}
        total={items.length}
        label="Flashcards"
        color="purple"
      />

      {/* Mastered Count */}
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600">Mastered</p>
        <p className="text-3xl font-bold text-purple-600">
          {masteredCards.length} / {items.length}
        </p>
      </div>

      {/* Flashcard */}
      <div className="mt-8 flex justify-center">
        <div
          onClick={handleFlip}
          className={`
            w-full max-w-sm h-80 cursor-pointer
            transition-transform duration-500 transform
            ${isFlipped ? 'scale-x-[-1]' : ''}
          `}
          style={{
            perspective: '1000px',
            transformStyle: 'preserve-3d',
          }}
        >
          <Card
            className={`
              w-full h-full flex flex-col items-center justify-center p-8
              bg-gradient-to-br from-purple-100 to-blue-100
              border-4 border-purple-300 rounded-2xl
              shadow-2xl
              ${isMastered ? 'ring-4 ring-green-400' : ''}
            `}
          >
            {!isFlipped ? (
              // Front side - Image
              <div className="text-center">
                <img
                  src={currentItem.imageUrl}
                  alt={currentItem.name}
                  className="w-48 h-48 object-cover rounded-lg mb-4"
                />
                <p className="text-sm text-gray-600">Click to reveal answer</p>
              </div>
            ) : (
              // Back side - Info
              <div className="text-center">
                <h2 className="text-4xl font-bold text-purple-700 mb-4">
                  {currentItem.displayName}
                </h2>
                <p className="text-lg text-gray-700 mb-4">
                  {currentItem.description}
                </p>
                {currentItem.funFact && (
                  <div className="bg-yellow-100 rounded-lg p-3 mt-4">
                    <p className="text-sm text-yellow-800">
                      💡 {currentItem.funFact}
                    </p>
                  </div>
                )}
              </div>
            )}
          </Card>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-8 flex gap-4 justify-center">
        <Button
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          variant="outline"
        >
          <ChevronLeft size={20} /> Previous
        </Button>

        <Button
          onClick={handleFlip}
          className="bg-purple-500 hover:bg-purple-600"
        >
          <RotateCw size={20} /> Flip
        </Button>

        <Button
          onClick={handleNext}
          disabled={currentIndex === items.length - 1 && !isFlipped}
        >
          Next <ChevronRight size={20} />
        </Button>
      </div>

      {/* Mastery Button */}
      {isFlipped && !isMastered && (
        <div className="mt-6 flex justify-center">
          <Button
            onClick={handleMastered}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8"
          >
            ✓ I Know This!
          </Button>
        </div>
      )}

      {/* Reset Button */}
      {currentIndex === items.length - 1 && (
        <div className="mt-6 flex justify-center">
          <Button
            onClick={handleReset}
            variant="outline"
          >
            <RotateCw size={20} /> Start Over
          </Button>
        </div>
      )}
    </div>
  );
}

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import FlashcardGame from '@/components/FlashcardGame';
import { alphabetAnimals, fruits, animals } from '@/lib/data';
import { ArrowLeft } from 'lucide-react';
import { useLocation } from 'wouter';
import { useState } from 'react';

export default function Flashcards() {
  const [, setLocation] = useLocation();
  const [selectedDeck, setSelectedDeck] = useState<'alphabets' | 'fruits' | 'animals' | null>(null);
  const [gameComplete, setGameComplete] = useState(false);

  const decks = [
    {
      id: 'alphabets',
      name: 'Alphabet Animals',
      emoji: '🔤',
      color: 'from-blue-400 to-blue-600',
      items: alphabetAnimals,
      description: 'Learn all 26 alphabet animals',
    },
    {
      id: 'fruits',
      name: 'Fruits',
      emoji: '🍎',
      color: 'from-orange-400 to-orange-600',
      items: fruits,
      description: `Learn ${fruits.length} different fruits`,
    },
    {
      id: 'animals',
      name: 'Animals',
      emoji: '🦁',
      color: 'from-green-400 to-green-600',
      items: animals,
      description: `Learn ${animals.length} amazing animals`,
    },
  ];

  const currentDeck = decks.find(d => d.id === selectedDeck);

  if (selectedDeck && currentDeck) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-100 p-6">
        <Button
          variant="outline"
          onClick={() => {
            setSelectedDeck(null);
            setGameComplete(false);
          }}
          className="mb-6"
        >
          <ArrowLeft size={20} /> Back to Decks
        </Button>

        {gameComplete ? (
          <div className="max-w-2xl mx-auto">
            <Card className="p-12 bg-gradient-to-br from-green-100 to-blue-100 text-center rounded-2xl">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">🎉 Great Job!</h2>
              <p className="text-2xl text-gray-700 mb-8">
                You've completed the {currentDeck.name} flashcard deck!
              </p>
              <div className="flex gap-4 justify-center">
                <Button
                  onClick={() => {
                    setSelectedDeck(null);
                    setGameComplete(false);
                  }}
                  className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8"
                >
                  Choose Another Deck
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
        ) : (
          <FlashcardGame
            items={currentDeck.items}
            onComplete={() => setGameComplete(true)}
          />
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-100 p-6">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <Button
          variant="outline"
          onClick={() => setLocation('/')}
          className="mb-6"
        >
          <ArrowLeft size={20} /> Back to Home
        </Button>

        <h1 className="text-4xl font-bold text-gray-800 mb-4">📇 Flashcards</h1>
        <p className="text-lg text-gray-700">
          Choose a deck and master the content with interactive flashcards!
        </p>
      </div>

      {/* Deck Selection */}
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {decks.map((deck) => (
            <Card
              key={deck.id}
              className={`
                bg-gradient-to-br ${deck.color} p-8 rounded-2xl
                cursor-pointer transition-all duration-300
                hover:shadow-2xl hover:scale-105 transform
                text-white
              `}
              onClick={() => setSelectedDeck(deck.id as 'alphabets' | 'fruits' | 'animals')}
            >
              <div className="text-5xl mb-4">{deck.emoji}</div>
              <h3 className="text-2xl font-bold mb-2">{deck.name}</h3>
              <p className="text-sm text-white text-opacity-90 mb-6">
                {deck.description}
              </p>
              <Button
                className="w-full bg-white text-gray-800 hover:bg-gray-100 font-bold"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedDeck(deck.id as 'alphabets' | 'fruits' | 'animals');
                }}
              >
                Start →
              </Button>
            </Card>
          ))}
        </div>

        {/* How It Works */}
        <Card className="p-8 bg-white rounded-2xl">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">💡 How Flashcards Work</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-4xl mb-3">1️⃣</p>
              <p className="font-semibold text-gray-800 mb-2">See the Image</p>
              <p className="text-gray-600">Look at the image on the front of the card</p>
            </div>
            <div>
              <p className="text-4xl mb-3">2️⃣</p>
              <p className="font-semibold text-gray-800 mb-2">Flip to Learn</p>
              <p className="text-gray-600">Click to flip and see the answer</p>
            </div>
            <div>
              <p className="text-4xl mb-3">3️⃣</p>
              <p className="font-semibold text-gray-800 mb-2">Mark as Mastered</p>
              <p className="text-gray-600">Click "I Know This!" when you've learned it</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

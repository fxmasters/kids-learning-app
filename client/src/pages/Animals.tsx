import { Button } from '@/components/ui/button';
import CharacterCard from '@/components/CharacterCard';
import ProgressBar from '@/components/ProgressBar';
import { animals } from '@/lib/data';
import { ArrowLeft } from 'lucide-react';
import { useLocation } from 'wouter';
import { useState } from 'react';

export default function Animals() {
  const [, setLocation] = useLocation();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [completed, setCompleted] = useState<string[]>([]);

  const handleComplete = (id: string) => {
    if (!completed.includes(id)) {
      setCompleted([...completed, id]);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-emerald-100 p-6">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <Button
          variant="outline"
          onClick={() => setLocation('/')}
          className="mb-6"
        >
          <ArrowLeft size={20} /> Back to Home
        </Button>

        <div className="flex justify-between items-center mb-6">
          <h1 className="text-4xl font-bold text-gray-800">🦁 Learn Animals</h1>
          <div className="text-right">
            <p className="text-sm text-gray-600">Progress</p>
            <p className="text-2xl font-bold text-green-600">{completed.length}/{animals.length}</p>
          </div>
        </div>

        <ProgressBar
          current={completed.length}
          total={animals.length}
          label="Animal Mastery"
          color="green"
        />
      </div>

      {/* Animals Grid */}
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {animals.map((animal) => (
            <div
              key={animal.id}
              onClick={() => setSelectedId(animal.id)}
              className="cursor-pointer"
            >
              <CharacterCard
                item={animal}
                isSelected={selectedId === animal.id}
                onClick={() => {
                  setSelectedId(animal.id);
                  handleComplete(animal.id);
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3">
        <Button
          className="bg-blue-500 hover:bg-blue-600 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg"
          onClick={() => setLocation('/quizzes')}
        >
          ❓
        </Button>
        <Button
          className="bg-purple-500 hover:bg-purple-600 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg"
          onClick={() => setLocation('/flashcards')}
        >
          📇
        </Button>
      </div>
    </div>
  );
}

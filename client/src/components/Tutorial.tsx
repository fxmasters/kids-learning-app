import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import { useState } from 'react';

export interface TutorialStep {
  id: string;
  title: string;
  description: string;
  image?: string;
  action?: string;
}

interface TutorialProps {
  steps: TutorialStep[];
  onComplete: () => void;
  onSkip: () => void;
}

export default function Tutorial({ steps, onComplete, onSkip }: TutorialProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const step = steps[currentStep];
  const isLastStep = currentStep === steps.length - 1;

  const handleNext = () => {
    if (isLastStep) {
      onComplete();
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onSkip}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition"
        >
          <X size={24} className="text-gray-600" />
        </button>

        {/* Tutorial Image */}
        {step.image && (
          <div className="mb-6 flex justify-center">
            <img
              src={step.image}
              alt={step.title}
              className="w-48 h-48 object-cover rounded-lg"
            />
          </div>
        )}

        {/* Title */}
        <h2 className="text-2xl font-bold text-gray-800 mb-3">{step.title}</h2>

        {/* Description */}
        <p className="text-gray-600 mb-6 leading-relaxed">{step.description}</p>

        {/* Step Indicator */}
        <div className="flex gap-2 mb-6 justify-center">
          {steps.map((_, index) => (
            <div
              key={index}
              className={`h-2 w-2 rounded-full transition-all ${
                index === currentStep ? 'bg-blue-500 w-6' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>

        {/* Action Button */}
        {step.action && (
          <div className="mb-6 p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
            <p className="text-sm text-blue-800 font-semibold">{step.action}</p>
          </div>
        )}

        {/* Buttons */}
        <div className="flex gap-3">
          <Button
            onClick={onSkip}
            variant="outline"
            className="flex-1"
          >
            Skip All
          </Button>
          <Button
            onClick={handleNext}
            className="flex-1 bg-blue-500 hover:bg-blue-600"
          >
            {isLastStep ? 'Start Learning!' : 'Next'}
          </Button>
        </div>
      </div>
    </div>
  );
}

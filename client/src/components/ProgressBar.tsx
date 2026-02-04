import { Progress } from '@/components/ui/progress';

interface ProgressBarProps {
  current: number;
  total: number;
  label?: string;
  showPercentage?: boolean;
  color?: 'blue' | 'green' | 'purple' | 'orange';
}

export default function ProgressBar({
  current,
  total,
  label,
  showPercentage = true,
  color = 'blue',
}: ProgressBarProps) {
  const percentage = Math.round((current / total) * 100);

  const colorClasses = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    purple: 'bg-purple-500',
    orange: 'bg-orange-500',
  };

  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-semibold text-gray-700">{label}</span>
          {showPercentage && (
            <span className="text-sm font-bold text-gray-800">{percentage}%</span>
          )}
        </div>
      )}

      <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
        <div
          className={`h-full ${colorClasses[color]} transition-all duration-500 rounded-full`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      {!label && (
        <div className="mt-2 text-xs text-gray-600 text-center">
          {current} / {total}
        </div>
      )}
    </div>
  );
}

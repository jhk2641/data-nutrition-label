interface RatingBarProps {
  label: string;
  value: number;
  showPercent?: boolean;
}

function getColor(value: number): string {
  if (value >= 80) return 'bg-green-500';
  if (value >= 60) return 'bg-yellow-500';
  if (value >= 40) return 'bg-orange-500';
  return 'bg-red-500';
}

function getTextColor(value: number): string {
  if (value >= 80) return 'text-green-700';
  if (value >= 60) return 'text-yellow-700';
  if (value >= 40) return 'text-orange-700';
  return 'text-red-700';
}

export default function RatingBar({ label, value, showPercent = true }: RatingBarProps) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className="py-1.5">
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm font-medium text-gray-800">{label}</span>
        {showPercent && (
          <span className={`text-sm font-bold tabular-nums ${getTextColor(clamped)}`}>
            {clamped}%
          </span>
        )}
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${getColor(clamped)}`}
          style={{ width: `${clamped}%` }}
          role="progressbar"
          aria-valuenow={clamped}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </div>
  );
}

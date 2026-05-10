import { Link } from 'react-router-dom';
import { Shield, ShieldAlert, Clock, BarChart2 } from 'lucide-react';
import type { DataNutritionLabel } from '../types/label';

interface Props {
  label: DataNutritionLabel;
  onDelete?: (id: string) => void;
}

function overallScore(r: DataNutritionLabel['ratings']): number {
  return Math.round((r.completeness + r.consistency + r.accuracy + r.timeliness) / 4);
}

function scoreColor(score: number): string {
  if (score >= 80) return 'text-green-600 bg-green-50 border-green-200';
  if (score >= 60) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
  if (score >= 40) return 'text-orange-600 bg-orange-50 border-orange-200';
  return 'text-red-600 bg-red-50 border-red-200';
}

function scoreRing(score: number): string {
  if (score >= 80) return 'border-green-500';
  if (score >= 60) return 'border-yellow-500';
  if (score >= 40) return 'border-orange-500';
  return 'border-red-500';
}

export default function LabelCard({ label, onDelete }: Props) {
  const score = overallScore(label.ratings);

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col">
      <div className="p-5 flex-1">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <Link
              to={`/labels/${label.id}`}
              className="font-bold text-gray-900 hover:text-black text-base leading-tight line-clamp-2 block"
            >
              {label.name}
            </Link>
            <div className="text-xs text-gray-400 mt-0.5">v{label.version} · {label.license}</div>
          </div>
          {/* Score ring */}
          <div
            className={`w-12 h-12 rounded-full border-4 flex items-center justify-center shrink-0 ${scoreRing(score)}`}
          >
            <span className={`text-sm font-black tabular-nums ${score >= 80 ? 'text-green-600' : score >= 60 ? 'text-yellow-600' : score >= 40 ? 'text-orange-600' : 'text-red-600'}`}>
              {score}
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 line-clamp-3 mb-3">{label.description}</p>

        {/* Stats row */}
        <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
          {label.numRecords !== undefined && (
            <span className="flex items-center gap-1">
              <BarChart2 size={12} />
              {label.numRecords.toLocaleString()} records
            </span>
          )}
          <span className="flex items-center gap-1">
            {label.containsPII ? (
              <ShieldAlert size={12} className="text-red-500" />
            ) : (
              <Shield size={12} className="text-green-500" />
            )}
            {label.containsPII ? 'Contains PII' : 'No PII'}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={12} />
            {new Date(label.dateCreated).getFullYear()}
          </span>
        </div>

        {/* Quality scores inline */}
        <div className={`flex gap-1 text-xs px-2 py-1.5 rounded border ${scoreColor(score)} mb-3`}>
          <span className="font-semibold">Quality:</span>
          <span>C:{label.ratings.completeness}%</span>
          <span className="text-gray-400">·</span>
          <span>K:{label.ratings.consistency}%</span>
          <span className="text-gray-400">·</span>
          <span>A:{label.ratings.accuracy}%</span>
          <span className="text-gray-400">·</span>
          <span>T:{label.ratings.timeliness}%</span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1">
          {label.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full"
            >
              {tag}
            </span>
          ))}
          {label.tags.length > 4 && (
            <span className="text-xs text-gray-400">+{label.tags.length - 4}</span>
          )}
        </div>
      </div>

      {/* Footer actions */}
      <div className="border-t border-gray-100 px-5 py-3 flex items-center justify-between">
        <span className="text-xs text-gray-400">{label.source}</span>
        <div className="flex gap-2">
          <Link
            to={`/labels/${label.id}`}
            className="text-xs font-medium text-blue-600 hover:text-blue-800"
          >
            View
          </Link>
          <Link
            to={`/labels/${label.id}/edit`}
            className="text-xs font-medium text-gray-600 hover:text-gray-900"
          >
            Edit
          </Link>
          {onDelete && (
            <button
              onClick={() => onDelete(label.id)}
              className="text-xs font-medium text-red-500 hover:text-red-700"
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

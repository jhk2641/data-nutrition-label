import { useState, useEffect, useCallback } from 'react';
import { Search, SlidersHorizontal, X, Database, TrendingUp, Shield } from 'lucide-react';
import LabelCard from '../components/LabelCard';
import { getLabels, deleteLabel, getAllTags } from '../api/client';
import type { DataNutritionLabel } from '../types/label';

export default function Dashboard() {
  const [labels, setLabels] = useState<DataNutritionLabel[]>([]);
  const [allTags, setAllTags] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const fetchLabels = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getLabels(search || undefined, selectedTags.length ? selectedTags : undefined);
      setLabels(data);
    } catch {
      setError('Failed to load labels. Is the server running?');
    } finally {
      setLoading(false);
    }
  }, [search, selectedTags]);

  useEffect(() => {
    getAllTags().then(setAllTags).catch(() => {});
  }, []);

  useEffect(() => {
    const t = setTimeout(fetchLabels, 300);
    return () => clearTimeout(t);
  }, [fetchLabels]);

  async function handleDelete(id: string) {
    if (!confirm('Delete this label? This cannot be undone.')) return;
    try {
      await deleteLabel(id);
      setLabels((prev) => prev.filter((l) => l.id !== id));
    } catch {
      alert('Failed to delete label.');
    }
  }

  function toggleTag(tag: string) {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }

  const avgScore =
    labels.length > 0
      ? Math.round(
          labels.reduce(
            (sum, l) =>
              sum +
              (l.ratings.completeness + l.ratings.consistency + l.ratings.accuracy + l.ratings.timeliness) /
                4,
            0
          ) / labels.length
        )
      : 0;

  const withPII = labels.filter((l) => l.containsPII).length;

  return (
    <div>
      {/* Hero */}
      <div className="mb-8">
        <h1 className="text-3xl font-black text-gray-900 mb-2">Dataset Registry</h1>
        <p className="text-gray-500 max-w-2xl">
          Browse and create Data Nutrition Labels — standardized transparency reports for datasets,
          inspired by food nutrition facts panels.
        </p>
      </div>

      {/* Stats bar */}
      {labels.length > 0 && (
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white border border-gray-200 rounded-lg p-4 flex items-center gap-3">
            <div className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center">
              <Database size={18} className="text-gray-600" />
            </div>
            <div>
              <div className="text-xl font-black text-gray-900">{labels.length}</div>
              <div className="text-xs text-gray-500">Datasets</div>
            </div>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4 flex items-center gap-3">
            <div className="w-9 h-9 bg-green-50 rounded-lg flex items-center justify-center">
              <TrendingUp size={18} className="text-green-600" />
            </div>
            <div>
              <div className="text-xl font-black text-gray-900">{avgScore}%</div>
              <div className="text-xs text-gray-500">Avg. Quality</div>
            </div>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4 flex items-center gap-3">
            <div className="w-9 h-9 bg-red-50 rounded-lg flex items-center justify-center">
              <Shield size={18} className="text-red-500" />
            </div>
            <div>
              <div className="text-xl font-black text-gray-900">{withPII}</div>
              <div className="text-xs text-gray-500">Contain PII</div>
            </div>
          </div>
        </div>
      )}

      {/* Search & filters */}
      <div className="mb-6 space-y-3">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search datasets…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X size={14} />
              </button>
            )}
          </div>
          <button
            onClick={() => setShowFilters((v) => !v)}
            className={`flex items-center gap-1.5 px-3 py-2.5 border rounded-lg text-sm font-medium transition-colors ${
              showFilters || selectedTags.length > 0
                ? 'border-black bg-black text-white'
                : 'border-gray-200 text-gray-700 hover:border-gray-300'
            }`}
          >
            <SlidersHorizontal size={14} />
            Filters
            {selectedTags.length > 0 && (
              <span className="bg-white text-black rounded-full w-4 h-4 text-xs flex items-center justify-center font-bold">
                {selectedTags.length}
              </span>
            )}
          </button>
        </div>

        {showFilters && allTags.length > 0 && (
          <div className="flex flex-wrap gap-2 p-3 bg-gray-50 rounded-lg border border-gray-200">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={`text-xs px-2.5 py-1 rounded-full border font-medium transition-colors ${
                  selectedTags.includes(tag)
                    ? 'bg-black text-white border-black'
                    : 'bg-white text-gray-600 border-gray-300 hover:border-gray-500'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        )}

        {selectedTags.length > 0 && (
          <button
            onClick={() => setSelectedTags([])}
            className="text-xs text-gray-500 hover:text-gray-700 flex items-center gap-1"
          >
            <X size={12} /> Clear filters
          </button>
        )}
      </div>

      {/* Content */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm mb-6">
          {error}
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-xl h-64 animate-pulse" />
          ))}
        </div>
      ) : labels.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <Database size={40} className="mx-auto mb-3 opacity-30" />
          <p className="font-medium">No datasets found</p>
          <p className="text-sm mt-1">Try adjusting your search or create a new label.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {labels.map((label) => (
            <LabelCard key={label.id} label={label} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}

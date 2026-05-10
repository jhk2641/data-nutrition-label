import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import LabelForm from '../components/LabelForm';
import { getLabel, updateLabel } from '../api/client';
import type { CreateLabelInput, DataNutritionLabel } from '../types/label';

export default function EditLabel() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [label, setLabel] = useState<DataNutritionLabel | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    getLabel(id)
      .then(setLabel)
      .catch(() => setError('Dataset not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleSubmit(data: CreateLabelInput) {
    if (!id) return;
    setIsSubmitting(true);
    setError('');
    try {
      await updateLabel(id, data);
      navigate(`/labels/${id}`);
    } catch {
      setError('Failed to save changes. Please try again.');
      setIsSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-32 bg-gray-100 rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  if (error && !label) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-500 mb-4">{error}</p>
        <Link to="/" className="text-blue-600 underline text-sm">Back to dashboard</Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <Link to={`/labels/${id}`} className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 mb-4">
          <ArrowLeft size={15} />
          Back to Label
        </Link>
        <h1 className="text-2xl font-black text-gray-900">Edit Label</h1>
        {label && <p className="text-gray-500 text-sm mt-1">{label.name}</p>}
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm mb-6">
          {error}
        </div>
      )}

      {label && (
        <LabelForm
          initialValues={label}
          onSubmit={handleSubmit}
          submitLabel="Save Changes"
          isLoading={isSubmitting}
        />
      )}
    </div>
  );
}

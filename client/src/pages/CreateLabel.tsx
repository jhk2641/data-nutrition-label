import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import LabelForm from '../components/LabelForm';
import { createLabel } from '../api/client';
import type { CreateLabelInput } from '../types/label';

export default function CreateLabel() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(data: CreateLabelInput) {
    setIsLoading(true);
    setError('');
    try {
      const label = await createLabel(data);
      navigate(`/labels/${label.id}`);
    } catch {
      setError('Failed to create label. Please try again.');
      setIsLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <Link to="/" className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 mb-4">
          <ArrowLeft size={15} />
          Back to Registry
        </Link>
        <h1 className="text-2xl font-black text-gray-900">Create Data Nutrition Label</h1>
        <p className="text-gray-500 text-sm mt-1">
          Document your dataset with a standardized transparency label.
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm mb-6">
          {error}
        </div>
      )}

      <LabelForm onSubmit={handleSubmit} submitLabel="Create Label" isLoading={isLoading} />
    </div>
  );
}

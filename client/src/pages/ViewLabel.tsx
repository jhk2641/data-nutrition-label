import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit, Trash2, Download, Printer, ExternalLink } from 'lucide-react';
import NutritionLabel from '../components/NutritionLabel';
import RatingBar from '../components/RatingBar';
import { getLabel, deleteLabel } from '../api/client';
import type { DataNutritionLabel } from '../types/label';

function InfoRow({ label, value }: { label: string; value: React.ReactNode }) {
  if (!value || (Array.isArray(value) && value.length === 0)) return null;
  return (
    <div className="flex flex-col sm:flex-row gap-1 py-2 border-b border-gray-100 last:border-b-0">
      <dt className="text-sm font-semibold text-gray-500 sm:w-44 shrink-0">{label}</dt>
      <dd className="text-sm text-gray-800">{value}</dd>
    </div>
  );
}

function formatDate(d: string | undefined): string {
  if (!d) return '—';
  return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

export default function ViewLabel() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [label, setLabel] = useState<DataNutritionLabel | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    getLabel(id)
      .then(setLabel)
      .catch(() => setError('Dataset not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleDelete() {
    if (!id || !confirm('Delete this label? This cannot be undone.')) return;
    try {
      await deleteLabel(id);
      navigate('/');
    } catch {
      alert('Failed to delete.');
    }
  }

  function handleExport() {
    if (!label) return;
    const blob = new Blob([JSON.stringify(label, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${label.name.replace(/\s+/g, '-').toLowerCase()}-nutrition-label.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="h-8 bg-gray-200 rounded w-48 mb-6 animate-pulse" />
        <div className="h-96 bg-gray-100 rounded-xl animate-pulse" />
      </div>
    );
  }

  if (error || !label) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-500 mb-4">{error || 'Label not found.'}</p>
        <Link to="/" className="text-blue-600 underline text-sm">Back to dashboard</Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Breadcrumb */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <Link to="/" className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900">
          <ArrowLeft size={15} />
          Back to Registry
        </Link>
        <div className="flex items-center gap-2 no-print">
          <button
            onClick={handleExport}
            className="flex items-center gap-1.5 text-sm px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-700"
          >
            <Download size={14} />
            Export JSON
          </button>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 text-sm px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-700"
          >
            <Printer size={14} />
            Print
          </button>
          <Link
            to={`/labels/${id}/edit`}
            className="flex items-center gap-1.5 text-sm px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-700"
          >
            <Edit size={14} />
            Edit
          </Link>
          <button
            onClick={handleDelete}
            className="flex items-center gap-1.5 text-sm px-3 py-1.5 border border-red-200 rounded-lg hover:bg-red-50 text-red-600"
          >
            <Trash2 size={14} />
            Delete
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 items-start">
        {/* Left: Nutrition Label visual */}
        <div className="sticky top-24">
          <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Label Preview</h2>
          <NutritionLabel label={label} />
          {label.url && (
            <a
              href={label.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-800 no-print"
            >
              <ExternalLink size={13} />
              Dataset source
            </a>
          )}
        </div>

        {/* Right: Detailed info */}
        <div className="space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-black text-gray-900 mb-1">{label.name}</h1>
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="text-sm text-gray-500 bg-gray-100 px-2 py-0.5 rounded">v{label.version}</span>
              <span className="text-sm text-gray-500 bg-gray-100 px-2 py-0.5 rounded">{label.license}</span>
              {label.tags.map((t) => (
                <span key={t} className="text-sm bg-blue-50 text-blue-700 px-2 py-0.5 rounded">{t}</span>
              ))}
            </div>
            <p className="text-gray-700 leading-relaxed">{label.description}</p>
          </div>

          {/* Quality Scores */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3 pb-1 border-b border-gray-200">
              Quality Scores
            </h2>
            <div className="space-y-1">
              <RatingBar label="Completeness" value={label.ratings.completeness} />
              <RatingBar label="Consistency" value={label.ratings.consistency} />
              <RatingBar label="Accuracy" value={label.ratings.accuracy} />
              <RatingBar label="Timeliness" value={label.ratings.timeliness} />
            </div>
          </section>

          {/* Provenance */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3 pb-1 border-b border-gray-200">
              Provenance
            </h2>
            <dl>
              <InfoRow label="Source" value={label.source} />
              <InfoRow label="Creators" value={label.creators.join(', ')} />
              <InfoRow label="Date Created" value={formatDate(label.dateCreated)} />
              <InfoRow label="Date Updated" value={label.dateUpdated ? formatDate(label.dateUpdated) : undefined} />
              <InfoRow label="Funded By" value={label.fundedBy} />
            </dl>
          </section>

          {/* Composition */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3 pb-1 border-b border-gray-200">
              Composition
            </h2>
            <dl>
              <InfoRow label="Data Types" value={label.dataTypes.join(', ')} />
              <InfoRow label="Formats" value={label.formats.join(', ')} />
              {label.size && (
                <InfoRow label="Size" value={`${label.size.value.toLocaleString()} ${label.size.unit}`} />
              )}
              <InfoRow
                label="Records"
                value={label.numRecords !== undefined ? label.numRecords.toLocaleString() : undefined}
              />
              <InfoRow
                label="Fields"
                value={label.numFields !== undefined ? label.numFields.toLocaleString() : undefined}
              />
              <InfoRow label="Geographic Coverage" value={label.geographicCoverage} />
            </dl>
          </section>

          {/* Collection */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3 pb-1 border-b border-gray-200">
              Collection
            </h2>
            <dl>
              <InfoRow label="Collection Method" value={label.collectionMethod} />
              <InfoRow
                label="Collection Period"
                value={
                  label.collectionPeriodStart || label.collectionPeriodEnd
                    ? `${formatDate(label.collectionPeriodStart)} — ${formatDate(label.collectionPeriodEnd)}`
                    : undefined
                }
              />
            </dl>
          </section>

          {/* Processing */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3 pb-1 border-b border-gray-200">
              Processing
            </h2>
            <dl>
              <InfoRow label="Preprocessing" value={label.preprocessingSteps} />
              <InfoRow
                label="Missing Data"
                value={
                  label.missingData.hasMissing ? (
                    <span className="text-yellow-700">
                      {label.missingData.percentage !== undefined && `${label.missingData.percentage}% missing. `}
                      {label.missingData.description}
                    </span>
                  ) : (
                    <span className="text-green-700">No missing values</span>
                  )
                }
              />
            </dl>
          </section>

          {/* Ethics */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3 pb-1 border-b border-gray-200">
              Ethics &amp; Privacy
            </h2>
            <dl>
              <InfoRow
                label="Contains PII"
                value={
                  label.containsPII ? (
                    <span className="text-red-600 font-semibold">Yes</span>
                  ) : (
                    <span className="text-green-600 font-semibold">No</span>
                  )
                }
              />
              <InfoRow
                label="Sensitive Attributes"
                value={label.sensitiveAttributes.length > 0 ? label.sensitiveAttributes.join(', ') : 'None'}
              />
              <InfoRow
                label="Consent Obtained"
                value={
                  label.consentObtained === undefined
                    ? 'Unknown'
                    : label.consentObtained
                    ? <span className="text-green-600 font-semibold">Yes</span>
                    : <span className="text-red-600 font-semibold">No</span>
                }
              />
            </dl>
          </section>

          {/* Biases */}
          {(label.biases.knownBiases.length > 0 || label.biases.mitigationSteps) && (
            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3 pb-1 border-b border-gray-200">
                Known Biases
              </h2>
              {label.biases.knownBiases.length > 0 && (
                <ul className="list-disc list-inside space-y-1 mb-3">
                  {label.biases.knownBiases.map((b, i) => (
                    <li key={i} className="text-sm text-gray-700">{b}</li>
                  ))}
                </ul>
              )}
              {label.biases.mitigationSteps && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <div className="text-xs font-semibold text-blue-700 uppercase tracking-wide mb-1">Mitigation</div>
                  <p className="text-sm text-blue-900">{label.biases.mitigationSteps}</p>
                </div>
              )}
            </section>
          )}

          {/* Uses */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3 pb-1 border-b border-gray-200">
              Intended Uses
            </h2>
            <ul className="list-disc list-inside space-y-1 mb-4">
              {label.intendedUses.map((u, i) => (
                <li key={i} className="text-sm text-gray-700">{u}</li>
              ))}
            </ul>
            {label.potentialMisuses.length > 0 && (
              <>
                <h3 className="text-sm font-semibold text-red-700 mb-2">Potential Misuses</h3>
                <ul className="list-disc list-inside space-y-1">
                  {label.potentialMisuses.map((u, i) => (
                    <li key={i} className="text-sm text-red-700">{u}</li>
                  ))}
                </ul>
              </>
            )}
          </section>

          <div className="text-xs text-gray-400 pb-4">
            Created: {formatDate(label.createdAt)} · Last updated: {formatDate(label.updatedAt)} · ID: {label.id}
          </div>
        </div>
      </div>
    </div>
  );
}

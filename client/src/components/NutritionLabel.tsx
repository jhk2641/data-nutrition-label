import type { DataNutritionLabel } from '../types/label';

interface Props {
  label: DataNutritionLabel;
}

function formatSize(size: DataNutritionLabel['size']): string {
  if (!size) return '—';
  return `${size.value.toLocaleString()} ${size.unit}`;
}

function formatNumber(n: number | undefined): string {
  if (n === undefined) return '—';
  return n.toLocaleString();
}

function formatDate(d: string | undefined): string {
  if (!d) return '—';
  return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function QualityRow({ name, value }: { name: string; value: number }) {
  const clamped = Math.max(0, Math.min(100, value));
  const filled = Math.round(clamped / 5);
  const empty = 20 - filled;
  return (
    <div className="py-1 border-b border-gray-300 last:border-b-0">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide w-28 shrink-0">{name}</span>
        <div className="flex-1 flex items-center gap-1">
          <div className="font-mono text-xs text-gray-800 leading-none tracking-tighter">
            {'█'.repeat(filled)}
            <span className="text-gray-300">{'░'.repeat(empty)}</span>
          </div>
        </div>
        <span className="text-sm font-black tabular-nums w-10 text-right">{clamped}%</span>
      </div>
    </div>
  );
}

function Badge({
  children,
  variant = 'neutral',
}: {
  children: React.ReactNode;
  variant?: 'neutral' | 'warning' | 'danger' | 'success';
}) {
  const cls = {
    neutral: 'bg-gray-100 text-gray-800 border border-gray-300',
    warning: 'bg-yellow-100 text-yellow-800 border border-yellow-300',
    danger: 'bg-red-100 text-red-800 border border-red-400',
    success: 'bg-green-100 text-green-800 border border-green-300',
  }[variant];
  return (
    <span className={`inline-block px-2 py-0.5 rounded text-xs font-semibold ${cls}`}>
      {children}
    </span>
  );
}

function Section({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <div className="border-t-4 border-black pt-2 pb-1">
      {title && <div className="text-xs font-black uppercase tracking-widest text-gray-500 mb-1">{title}</div>}
      {children}
    </div>
  );
}

export default function NutritionLabel({ label }: Props) {
  const overallScore = Math.round(
    (label.ratings.completeness +
      label.ratings.consistency +
      label.ratings.accuracy +
      label.ratings.timeliness) /
      4
  );

  return (
    <div className="bg-white border-4 border-black w-full max-w-sm font-sans" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>
      {/* Header */}
      <div className="px-3 pt-3 pb-1">
        <div className="text-2xl font-black leading-tight tracking-tight">Data Nutrition Facts</div>
        <div className="border-t border-black mt-1 mb-1" />
        <div className="text-xs text-gray-600">
          {label.numRecords !== undefined ? (
            <span>
              <strong>{formatNumber(label.numRecords)}</strong> records ·{' '}
              <strong>{formatNumber(label.numFields)}</strong> fields
            </span>
          ) : (
            <span>Dataset composition below</span>
          )}
        </div>
        <div className="text-xs text-gray-500">Size: {formatSize(label.size)}</div>
      </div>

      {/* Name + version */}
      <div className="border-t-8 border-black px-3 py-2">
        <div className="text-xl font-black leading-tight">{label.name}</div>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs text-gray-600 font-medium">v{label.version}</span>
          <span className="text-gray-300">·</span>
          <span className="text-xs text-gray-600">{label.license}</span>
        </div>
      </div>

      {/* Quality Scores */}
      <div className="border-t-4 border-black px-3 pt-2 pb-1">
        <div className="flex justify-between items-baseline mb-1">
          <span className="text-xs font-black uppercase tracking-widest">Quality Score</span>
          <span className="text-xs text-gray-500">% of 100</span>
        </div>
        <div className="border-t border-black" />
        <QualityRow name="Completeness" value={label.ratings.completeness} />
        <QualityRow name="Consistency" value={label.ratings.consistency} />
        <QualityRow name="Accuracy" value={label.ratings.accuracy} />
        <QualityRow name="Timeliness" value={label.ratings.timeliness} />
        <div className="border-t-4 border-black mt-1 pt-1 flex items-center justify-between">
          <span className="text-xs font-black uppercase">Overall</span>
          <span className="text-base font-black">{overallScore}%</span>
        </div>
      </div>

      {/* Data Types & Formats */}
      <Section title="Composition">
        <div className="flex flex-wrap gap-1 mb-1">
          {label.dataTypes.map((t) => (
            <Badge key={t} variant="neutral">{t}</Badge>
          ))}
        </div>
        <div className="text-xs text-gray-600">
          <strong>Formats:</strong> {label.formats.join(', ') || '—'}
        </div>
        {label.geographicCoverage && (
          <div className="text-xs text-gray-600 mt-0.5">
            <strong>Coverage:</strong> {label.geographicCoverage}
          </div>
        )}
      </Section>

      {/* Privacy & Ethics */}
      <Section title="Privacy &amp; Ethics">
        <div className="flex flex-wrap gap-1 mb-1">
          <Badge variant={label.containsPII ? 'danger' : 'success'}>
            {label.containsPII ? '⚠ Contains PII' : '✓ No PII'}
          </Badge>
          {label.consentObtained !== undefined && (
            <Badge variant={label.consentObtained ? 'success' : 'warning'}>
              {label.consentObtained ? '✓ Consent obtained' : '⚠ No consent'}
            </Badge>
          )}
        </div>
        {label.sensitiveAttributes.length > 0 && (
          <div className="text-xs text-gray-700 mt-0.5">
            <strong>Sensitive attributes:</strong>{' '}
            {label.sensitiveAttributes.join(', ')}
          </div>
        )}
      </Section>

      {/* Missing Data */}
      <Section title="Missing Data">
        {label.missingData.hasMissing ? (
          <>
            <Badge variant="warning">
              {label.missingData.percentage !== undefined
                ? `${label.missingData.percentage}% missing`
                : 'Has missing values'}
            </Badge>
            {label.missingData.description && (
              <p className="text-xs text-gray-600 mt-0.5">{label.missingData.description}</p>
            )}
          </>
        ) : (
          <Badge variant="success">Complete — no missing values</Badge>
        )}
      </Section>

      {/* Known Biases */}
      {label.biases.knownBiases.length > 0 && (
        <Section title="Known Biases">
          <ul className="list-disc list-inside space-y-0.5">
            {label.biases.knownBiases.map((b, i) => (
              <li key={i} className="text-xs text-gray-700">{b}</li>
            ))}
          </ul>
        </Section>
      )}

      {/* Provenance */}
      <Section title="Provenance">
        <div className="text-xs space-y-0.5">
          <div><strong>Source:</strong> {label.source}</div>
          <div><strong>Creators:</strong> {label.creators.join(', ')}</div>
          <div><strong>Created:</strong> {formatDate(label.dateCreated)}</div>
          {label.dateUpdated && (
            <div><strong>Updated:</strong> {formatDate(label.dateUpdated)}</div>
          )}
          {label.fundedBy && <div><strong>Funded by:</strong> {label.fundedBy}</div>}
        </div>
      </Section>

      {/* Intended Uses */}
      <Section title="Intended Uses">
        <ul className="list-disc list-inside space-y-0.5">
          {label.intendedUses.map((u, i) => (
            <li key={i} className="text-xs text-gray-700">{u}</li>
          ))}
        </ul>
      </Section>

      {/* Footer */}
      <div className="border-t border-black px-3 py-2 bg-gray-50">
        <p className="text-xs text-gray-500 leading-tight">
          * Quality scores are self-reported by dataset publishers.
          Always validate datasets before production use.
        </p>
        {label.url && (
          <a
            href={label.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-blue-600 underline mt-1 block truncate"
          >
            {label.url}
          </a>
        )}
      </div>
    </div>
  );
}

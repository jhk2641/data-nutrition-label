import { useState } from 'react';
import { Plus, X, ChevronDown } from 'lucide-react';
import FormSection from './FormSection';
import type { CreateLabelInput } from '../types/label';

interface Props {
  initialValues?: Partial<CreateLabelInput>;
  onSubmit: (data: CreateLabelInput) => Promise<void>;
  submitLabel?: string;
  isLoading?: boolean;
}

type ArrayField = keyof Pick<
  CreateLabelInput,
  | 'tags'
  | 'creators'
  | 'dataTypes'
  | 'formats'
  | 'intendedUses'
  | 'potentialMisuses'
  | 'sensitiveAttributes'
>;

const DATA_TYPE_OPTIONS = ['tabular', 'text', 'image', 'audio', 'video', 'geospatial', 'time-series', 'graph'];
const FORMAT_OPTIONS = ['CSV', 'JSON', 'Parquet', 'JSONL', 'PNG', 'JPEG', 'MP4', 'WAV', 'XML', 'HDF5', 'WARC', 'Avro', 'Arrow', 'SQL'];
const LICENSE_OPTIONS = ['CC0 1.0', 'CC BY 4.0', 'CC BY-SA 4.0', 'CC BY-NC 4.0', 'MIT', 'Apache 2.0', 'Custom Open License', 'Proprietary', 'Other'];

function Field({
  label,
  required,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {hint && <p className="text-xs text-gray-400 mt-1">{hint}</p>}
    </div>
  );
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent disabled:bg-gray-50 ${props.className ?? ''}`}
    />
  );
}

function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      rows={props.rows ?? 3}
      className={`w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent resize-y ${props.className ?? ''}`}
    />
  );
}

function Select(props: React.SelectHTMLAttributes<HTMLSelectElement> & { children: React.ReactNode }) {
  const { children, ...rest } = props;
  return (
    <div className="relative">
      <select
        {...rest}
        className={`w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent appearance-none bg-white pr-8 ${rest.className ?? ''}`}
      >
        {children}
      </select>
      <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
    </div>
  );
}

function ArrayInput({
  values,
  onChange,
  placeholder,
  suggestions,
}: {
  values: string[];
  onChange: (vals: string[]) => void;
  placeholder?: string;
  suggestions?: string[];
}) {
  const [draft, setDraft] = useState('');

  function add() {
    const trimmed = draft.trim();
    if (trimmed && !values.includes(trimmed)) {
      onChange([...values, trimmed]);
    }
    setDraft('');
  }

  function remove(v: string) {
    onChange(values.filter((x) => x !== v));
  }

  return (
    <div>
      <div className="flex gap-2 mb-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') { e.preventDefault(); add(); }
          }}
          placeholder={placeholder}
          list="array-suggestions"
          className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
        />
        {suggestions && (
          <datalist id="array-suggestions">
            {suggestions.filter((s) => !values.includes(s)).map((s) => (
              <option key={s} value={s} />
            ))}
          </datalist>
        )}
        <button
          type="button"
          onClick={add}
          disabled={!draft.trim()}
          className="flex items-center gap-1 px-3 py-2 bg-black text-white text-sm rounded-lg hover:bg-gray-800 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <Plus size={14} />
          Add
        </button>
      </div>
      {values.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {values.map((v) => (
            <span
              key={v}
              className="flex items-center gap-1 bg-gray-100 text-gray-700 text-xs px-2.5 py-1 rounded-full"
            >
              {v}
              <button
                type="button"
                onClick={() => remove(v)}
                className="text-gray-400 hover:text-red-500 transition-colors"
              >
                <X size={11} />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function RangeInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  const color =
    value >= 80 ? '#22c55e' : value >= 60 ? '#eab308' : value >= 40 ? '#f97316' : '#ef4444';
  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm font-semibold text-gray-700">{label}</span>
        <span className="text-sm font-bold tabular-nums" style={{ color }}>{value}%</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-black"
      />
      <div className="flex justify-between text-xs text-gray-400 mt-0.5">
        <span>0%</span>
        <span>50%</span>
        <span>100%</span>
      </div>
    </div>
  );
}

const DEFAULTS: CreateLabelInput = {
  name: '',
  version: '1.0.0',
  description: '',
  url: '',
  license: 'CC BY 4.0',
  tags: [],
  source: '',
  creators: [],
  dateCreated: '',
  dateUpdated: '',
  fundedBy: '',
  dataTypes: [],
  formats: [],
  numRecords: undefined,
  numFields: undefined,
  collectionMethod: '',
  collectionPeriodStart: '',
  collectionPeriodEnd: '',
  geographicCoverage: '',
  preprocessingSteps: '',
  missingData: { hasMissing: false, percentage: undefined, description: '' },
  intendedUses: [],
  potentialMisuses: [],
  containsPII: false,
  sensitiveAttributes: [],
  consentObtained: undefined,
  biases: { knownBiases: [], mitigationSteps: '' },
  ratings: { completeness: 80, consistency: 80, accuracy: 80, timeliness: 80 },
};

export default function LabelForm({ initialValues, onSubmit, submitLabel = 'Create Label', isLoading }: Props) {
  const [form, setForm] = useState<CreateLabelInput>({ ...DEFAULTS, ...initialValues });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function set<K extends keyof CreateLabelInput>(key: K, value: CreateLabelInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: '' }));
  }

  function setArray(key: ArrayField, values: string[]) {
    setForm((prev) => ({ ...prev, [key]: values }));
  }

  function setRating(key: keyof CreateLabelInput['ratings'], value: number) {
    setForm((prev) => ({ ...prev, ratings: { ...prev.ratings, [key]: value } }));
  }

  function validate(): boolean {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.description.trim()) e.description = 'Description is required';
    if (!form.source.trim()) e.source = 'Source is required';
    if (form.creators.length === 0) e.creators = 'At least one creator is required';
    if (!form.dateCreated) e.dateCreated = 'Creation date is required';
    if (!form.collectionMethod.trim()) e.collectionMethod = 'Collection method is required';
    if (!form.preprocessingSteps.trim()) e.preprocessingSteps = 'Preprocessing steps are required';
    if (form.intendedUses.length === 0) e.intendedUses = 'Add at least one intended use';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const clean: CreateLabelInput = {
      ...form,
      url: form.url || undefined,
      dateUpdated: form.dateUpdated || undefined,
      fundedBy: form.fundedBy || undefined,
      collectionPeriodStart: form.collectionPeriodStart || undefined,
      collectionPeriodEnd: form.collectionPeriodEnd || undefined,
      geographicCoverage: form.geographicCoverage || undefined,
      missingData: {
        ...form.missingData,
        description: form.missingData.description || undefined,
      },
      biases: {
        ...form.biases,
        mitigationSteps: form.biases.mitigationSteps || undefined,
      },
    };

    await onSubmit(clean);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {Object.keys(errors).length > 0 && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">
          Please fix the errors below before submitting.
        </div>
      )}

      {/* Basic Info */}
      <FormSection title="Basic Information" description="Core metadata about the dataset.">
        <Field label="Dataset Name" required>
          <Input
            value={form.name}
            onChange={(e) => set('name', e.target.value)}
            placeholder="e.g. MNIST Handwritten Digits"
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Version">
            <Input
              value={form.version}
              onChange={(e) => set('version', e.target.value)}
              placeholder="1.0.0"
            />
          </Field>
          <Field label="License">
            <Select value={form.license} onChange={(e) => set('license', e.target.value)}>
              {LICENSE_OPTIONS.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </Select>
          </Field>
        </div>
        <Field label="Description" required>
          <Textarea
            value={form.description}
            onChange={(e) => set('description', e.target.value)}
            placeholder="Describe the dataset — what it contains, its purpose, and any key characteristics."
            rows={4}
          />
          {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
        </Field>
        <Field label="Dataset URL" hint="Link to the dataset homepage or download page.">
          <Input
            type="url"
            value={form.url ?? ''}
            onChange={(e) => set('url', e.target.value)}
            placeholder="https://"
          />
        </Field>
        <Field label="Tags" hint="Keywords that describe the dataset. Press Enter or click Add.">
          <ArrayInput
            values={form.tags}
            onChange={(v) => setArray('tags', v)}
            placeholder="e.g. nlp, classification, benchmark"
          />
        </Field>
      </FormSection>

      {/* Provenance */}
      <FormSection title="Provenance" description="Where the dataset came from and who created it.">
        <Field label="Source" required hint="Organization or repository that published the dataset.">
          <Input
            value={form.source}
            onChange={(e) => set('source', e.target.value)}
            placeholder="e.g. UCI Machine Learning Repository"
          />
          {errors.source && <p className="text-red-500 text-xs mt-1">{errors.source}</p>}
        </Field>
        <Field label="Creators" required hint="Names of the dataset authors.">
          <ArrayInput
            values={form.creators}
            onChange={(v) => setArray('creators', v)}
            placeholder="e.g. Jane Smith"
          />
          {errors.creators && <p className="text-red-500 text-xs mt-1">{errors.creators}</p>}
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Date Created" required>
            <Input
              type="date"
              value={form.dateCreated}
              onChange={(e) => set('dateCreated', e.target.value)}
            />
            {errors.dateCreated && <p className="text-red-500 text-xs mt-1">{errors.dateCreated}</p>}
          </Field>
          <Field label="Date Updated">
            <Input
              type="date"
              value={form.dateUpdated ?? ''}
              onChange={(e) => set('dateUpdated', e.target.value)}
            />
          </Field>
        </div>
        <Field label="Funded By">
          <Input
            value={form.fundedBy ?? ''}
            onChange={(e) => set('fundedBy', e.target.value)}
            placeholder="e.g. National Science Foundation"
          />
        </Field>
      </FormSection>

      {/* Composition */}
      <FormSection title="Composition" description="What the dataset contains and its structure.">
        <Field label="Data Types" hint="The modalities or types of data in the dataset.">
          <ArrayInput
            values={form.dataTypes}
            onChange={(v) => setArray('dataTypes', v)}
            placeholder="Select or type a data type"
            suggestions={DATA_TYPE_OPTIONS}
          />
        </Field>
        <Field label="File Formats">
          <ArrayInput
            values={form.formats}
            onChange={(v) => setArray('formats', v)}
            placeholder="Select or type a format"
            suggestions={FORMAT_OPTIONS}
          />
        </Field>
        <div className="grid grid-cols-3 gap-4">
          <Field label="Number of Records">
            <Input
              type="number"
              min={0}
              value={form.numRecords ?? ''}
              onChange={(e) => set('numRecords', e.target.value ? Number(e.target.value) : undefined)}
              placeholder="70000"
            />
          </Field>
          <Field label="Number of Fields">
            <Input
              type="number"
              min={0}
              value={form.numFields ?? ''}
              onChange={(e) => set('numFields', e.target.value ? Number(e.target.value) : undefined)}
              placeholder="15"
            />
          </Field>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Size</label>
            <div className="flex gap-2">
              <Input
                type="number"
                min={0}
                value={form.size?.value ?? ''}
                onChange={(e) =>
                  set('size', e.target.value ? { value: Number(e.target.value), unit: form.size?.unit ?? 'MB' } : undefined)
                }
                placeholder="250"
              />
              <Select
                value={form.size?.unit ?? 'MB'}
                onChange={(e) =>
                  set('size', form.size ? { ...form.size, unit: e.target.value as 'bytes' | 'KB' | 'MB' | 'GB' | 'TB' } : undefined)
                }
                className="w-24"
              >
                {(['bytes', 'KB', 'MB', 'GB', 'TB'] as const).map((u) => (
                  <option key={u} value={u}>{u}</option>
                ))}
              </Select>
            </div>
          </div>
        </div>
        <Field label="Geographic Coverage">
          <Input
            value={form.geographicCoverage ?? ''}
            onChange={(e) => set('geographicCoverage', e.target.value)}
            placeholder="e.g. United States, Global"
          />
        </Field>
      </FormSection>

      {/* Collection */}
      <FormSection title="Collection" description="How the data was collected.">
        <Field label="Collection Method" required>
          <Textarea
            value={form.collectionMethod}
            onChange={(e) => set('collectionMethod', e.target.value)}
            placeholder="Describe how the data was collected — the process, tools, instruments, or surveys used."
          />
          {errors.collectionMethod && <p className="text-red-500 text-xs mt-1">{errors.collectionMethod}</p>}
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Collection Period Start">
            <Input
              type="date"
              value={form.collectionPeriodStart ?? ''}
              onChange={(e) => set('collectionPeriodStart', e.target.value)}
            />
          </Field>
          <Field label="Collection Period End">
            <Input
              type="date"
              value={form.collectionPeriodEnd ?? ''}
              onChange={(e) => set('collectionPeriodEnd', e.target.value)}
            />
          </Field>
        </div>
      </FormSection>

      {/* Processing */}
      <FormSection title="Processing" description="How the data was cleaned and preprocessed.">
        <Field label="Preprocessing Steps" required>
          <Textarea
            value={form.preprocessingSteps}
            onChange={(e) => set('preprocessingSteps', e.target.value)}
            placeholder="Describe normalization, filtering, deduplication, and other preprocessing applied."
          />
          {errors.preprocessingSteps && <p className="text-red-500 text-xs mt-1">{errors.preprocessingSteps}</p>}
        </Field>
        <div className="space-y-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="hasMissing"
              checked={form.missingData.hasMissing}
              onChange={(e) =>
                set('missingData', { ...form.missingData, hasMissing: e.target.checked })
              }
              className="w-4 h-4 rounded"
            />
            <label htmlFor="hasMissing" className="text-sm font-semibold text-gray-700">
              Dataset contains missing values
            </label>
          </div>
          {form.missingData.hasMissing && (
            <div className="space-y-3 pl-7">
              <Field label="Percentage Missing">
                <Input
                  type="number"
                  min={0}
                  max={100}
                  step={0.1}
                  value={form.missingData.percentage ?? ''}
                  onChange={(e) =>
                    set('missingData', {
                      ...form.missingData,
                      percentage: e.target.value ? Number(e.target.value) : undefined,
                    })
                  }
                  placeholder="e.g. 2.5"
                />
              </Field>
              <Field label="Description">
                <Textarea
                  value={form.missingData.description ?? ''}
                  onChange={(e) =>
                    set('missingData', { ...form.missingData, description: e.target.value })
                  }
                  placeholder="Which columns/fields have missing values and why."
                  rows={2}
                />
              </Field>
            </div>
          )}
        </div>
      </FormSection>

      {/* Ethics */}
      <FormSection title="Ethics &amp; Privacy" description="Privacy and ethical considerations for this dataset.">
        <div className="space-y-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="containsPII"
              checked={form.containsPII}
              onChange={(e) => set('containsPII', e.target.checked)}
              className="w-4 h-4 rounded"
            />
            <label htmlFor="containsPII" className="text-sm font-semibold text-gray-700">
              Contains Personally Identifiable Information (PII)
            </label>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="consentKnown"
              checked={form.consentObtained !== undefined}
              onChange={(e) =>
                set('consentObtained', e.target.checked ? false : undefined)
              }
              className="w-4 h-4 rounded"
            />
            <label htmlFor="consentKnown" className="text-sm font-semibold text-gray-700">
              Consent status is known
            </label>
          </div>
          {form.consentObtained !== undefined && (
            <div className="flex items-center gap-3 pl-7">
              <input
                type="checkbox"
                id="consentObtained"
                checked={form.consentObtained}
                onChange={(e) => set('consentObtained', e.target.checked)}
                className="w-4 h-4 rounded"
              />
              <label htmlFor="consentObtained" className="text-sm text-gray-700">
                Consent was obtained from data subjects
              </label>
            </div>
          )}
        </div>

        <Field label="Sensitive Attributes" hint="Demographic or sensitive variables present in the dataset.">
          <ArrayInput
            values={form.sensitiveAttributes}
            onChange={(v) => setArray('sensitiveAttributes', v)}
            placeholder="e.g. race, gender, age, religion"
          />
        </Field>
      </FormSection>

      {/* Biases */}
      <FormSection title="Biases" description="Known biases and steps taken to address them.">
        <Field label="Known Biases" hint="Add each known bias separately.">
          <ArrayInput
            values={form.biases.knownBiases}
            onChange={(v) => set('biases', { ...form.biases, knownBiases: v })}
            placeholder="e.g. Gender bias in income column"
          />
        </Field>
        <Field label="Mitigation Steps">
          <Textarea
            value={form.biases.mitigationSteps ?? ''}
            onChange={(e) => set('biases', { ...form.biases, mitigationSteps: e.target.value })}
            placeholder="Describe steps taken or recommended to mitigate known biases."
            rows={2}
          />
        </Field>
      </FormSection>

      {/* Uses */}
      <FormSection title="Uses" description="How the dataset is intended to be used (and how it should not be).">
        <Field label="Intended Uses" required hint="Describe each intended use case separately.">
          <ArrayInput
            values={form.intendedUses}
            onChange={(v) => setArray('intendedUses', v)}
            placeholder="e.g. Training image classifiers"
          />
          {errors.intendedUses && <p className="text-red-500 text-xs mt-1">{errors.intendedUses}</p>}
        </Field>
        <Field label="Potential Misuses" hint="Describe uses that should be avoided or that could cause harm.">
          <ArrayInput
            values={form.potentialMisuses}
            onChange={(v) => setArray('potentialMisuses', v)}
            placeholder="e.g. Making high-stakes decisions without validation"
          />
        </Field>
      </FormSection>

      {/* Quality */}
      <FormSection title="Quality Scores" description="Self-reported quality ratings on a scale of 0–100%.">
        <div className="space-y-6">
          <RangeInput
            label="Completeness — How complete is the dataset?"
            value={form.ratings.completeness}
            onChange={(v) => setRating('completeness', v)}
          />
          <RangeInput
            label="Consistency — How internally consistent is the data?"
            value={form.ratings.consistency}
            onChange={(v) => setRating('consistency', v)}
          />
          <RangeInput
            label="Accuracy — How accurate is the data relative to ground truth?"
            value={form.ratings.accuracy}
            onChange={(v) => setRating('accuracy', v)}
          />
          <RangeInput
            label="Timeliness — How current and up-to-date is the data?"
            value={form.ratings.timeliness}
            onChange={(v) => setRating('timeliness', v)}
          />
        </div>
      </FormSection>

      {/* Submit */}
      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={() => window.history.back()}
          className="px-5 py-2.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="px-6 py-2.5 bg-black text-white rounded-lg text-sm font-bold hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Saving…' : submitLabel}
        </button>
      </div>
    </form>
  );
}

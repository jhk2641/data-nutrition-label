import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';
import type { DataNutritionLabel, CreateLabelInput, UpdateLabelInput } from '../types/label.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_FILE = path.join(__dirname, '../../data/labels.json');

const SAMPLE_DATA: DataNutritionLabel[] = [
  {
    id: 'mnst-001',
    createdAt: '2024-01-15T00:00:00.000Z',
    updatedAt: '2024-01-15T00:00:00.000Z',
    name: 'MNIST Handwritten Digits',
    version: '1.0.0',
    description: 'A large database of handwritten digits commonly used for training image processing systems. Contains 70,000 grayscale images of handwritten digits (0–9) at 28×28 pixels, split into 60,000 training and 10,000 test examples.',
    url: 'http://yann.lecun.com/exdb/mnist/',
    license: 'CC BY-SA 3.0',
    tags: ['computer-vision', 'classification', 'benchmark', 'images'],
    source: 'National Institute of Standards and Technology (NIST)',
    creators: ['Yann LeCun', 'Corinna Cortes', 'Christopher J.C. Burges'],
    dateCreated: '1998-01-01',
    dateUpdated: '2010-01-01',
    fundedBy: 'NIST',
    dataTypes: ['image'],
    formats: ['IDX', 'PNG', 'CSV'],
    size: { value: 11, unit: 'MB' },
    numRecords: 70000,
    numFields: 785,
    collectionMethod: 'Collected from American Census Bureau employees and high school students. Images were size-normalized and centered in a fixed-size image.',
    collectionPeriodStart: '1994-01-01',
    collectionPeriodEnd: '1998-01-01',
    geographicCoverage: 'United States',
    preprocessingSteps: 'Anti-aliased grayscale images normalized to fit in a 20×20 pixel box preserving aspect ratio, then centered in a 28×28 image by computing the center of mass of the pixels.',
    missingData: { hasMissing: false, percentage: 0 },
    intendedUses: [
      'Benchmarking machine learning algorithms',
      'Training image classification models',
      'Educational purposes for deep learning'
    ],
    potentialMisuses: [
      'Not suitable for production OCR systems without augmentation',
      'Performance on MNIST does not guarantee real-world digit recognition performance'
    ],
    containsPII: false,
    sensitiveAttributes: [],
    consentObtained: true,
    biases: {
      knownBiases: [
        'Digits are centered and normalized, unlike real-world handwriting',
        'Primarily collected from US-based writers',
        'Limited variation in writing instruments and paper types'
      ],
      mitigationSteps: 'Use in conjunction with other datasets for robust OCR systems.'
    },
    ratings: { completeness: 98, consistency: 95, accuracy: 97, timeliness: 60 }
  },
  {
    id: 'adult-002',
    createdAt: '2024-02-01T00:00:00.000Z',
    updatedAt: '2024-02-01T00:00:00.000Z',
    name: 'Adult Income Dataset (Census)',
    version: '2.0.0',
    description: 'Extraction from the 1994 US Census database. The prediction task is to determine whether a person makes over $50K/year. Contains demographic and employment information for ~48,842 individuals.',
    url: 'https://archive.ics.uci.edu/ml/datasets/adult',
    license: 'CC BY 4.0',
    tags: ['tabular', 'fairness', 'classification', 'socioeconomic', 'census'],
    source: 'UCI Machine Learning Repository / US Census Bureau',
    creators: ['Barry Becker', 'Ronny Kohavi'],
    dateCreated: '1996-05-01',
    dateUpdated: '2023-01-01',
    fundedBy: 'US Census Bureau',
    dataTypes: ['tabular'],
    formats: ['CSV', 'ARFF'],
    size: { value: 3, unit: 'MB' },
    numRecords: 48842,
    numFields: 15,
    collectionMethod: 'Extracted from the 1994 Census Bureau database using specific conditions: age > 16, adjusted gross income > 100, final weight > 1, hours per week > 0.',
    collectionPeriodStart: '1994-01-01',
    collectionPeriodEnd: '1994-12-31',
    geographicCoverage: 'United States',
    preprocessingSteps: 'Missing values replaced with mode. Continuous features left as-is. Categorical features label-encoded. Train/test split: 32,561 / 16,281.',
    missingData: {
      hasMissing: true,
      percentage: 2.8,
      description: 'Missing values in workclass (1836 missing), occupation (1843 missing), and native-country (583 missing) columns.'
    },
    intendedUses: [
      'Fairness and bias research in ML',
      'Income prediction benchmarking',
      'Demographic analysis studies',
      'Testing fairness-aware algorithms'
    ],
    potentialMisuses: [
      'Using for real hiring or lending decisions without significant re-evaluation',
      'Treating 1994 income patterns as current',
      'Ignoring demographic disparities in the data when building models'
    ],
    containsPII: false,
    sensitiveAttributes: ['race', 'sex', 'age', 'native-country', 'marital-status'],
    consentObtained: true,
    biases: {
      knownBiases: [
        'Significant gender bias: women heavily underrepresented in high-income bracket',
        'Racial disparities in income distribution reflecting historical inequities',
        'Data from 1994 does not reflect current labor market conditions',
        'US-centric: 91% of samples from the United States',
        'Married-couple-family bias in high earners'
      ],
      mitigationSteps: 'Apply fairness constraints during model training. Evaluate predictions disaggregated by race, sex, and age. Consider reweighting or resampling to reduce bias.'
    },
    ratings: { completeness: 97, consistency: 88, accuracy: 82, timeliness: 35 }
  },
  {
    id: 'commoncrawl-003',
    createdAt: '2024-03-01T00:00:00.000Z',
    updatedAt: '2024-03-01T00:00:00.000Z',
    name: 'Common Crawl (March 2024)',
    version: '2024-03',
    description: 'A corpus of web crawl data composed of over 3 billion web pages collected since 2008. Used extensively as pretraining data for large language models. Raw HTML, metadata, and extracted plain text available.',
    url: 'https://commoncrawl.org',
    license: 'Custom Open License',
    tags: ['text', 'nlp', 'web', 'large-scale', 'multilingual', 'pretraining'],
    source: 'Common Crawl Foundation',
    creators: ['Common Crawl Foundation'],
    dateCreated: '2008-01-01',
    dateUpdated: '2024-03-01',
    fundedBy: 'Various technology companies and non-profit contributors',
    dataTypes: ['text', 'structured'],
    formats: ['WARC', 'WET', 'WAT'],
    size: { value: 250, unit: 'TB' },
    numRecords: 3200000000,
    numFields: 12,
    collectionMethod: 'Automated web crawl using Nutch and custom crawler infrastructure. URLs sourced from existing web graphs and URL frontier discovery.',
    collectionPeriodStart: '2008-01-01',
    collectionPeriodEnd: '2024-03-31',
    geographicCoverage: 'Global (biased toward English-speaking countries)',
    preprocessingSteps: 'Minimal: deduplication via URL and content hashing, spam filtering, some language detection. End users are expected to perform further filtering (e.g., CCNet, C4, RefinedWeb).',
    missingData: {
      hasMissing: true,
      percentage: 15,
      description: 'Many pages have partial content due to JavaScript rendering. Metadata fields (language, encoding) missing for ~15% of pages.'
    },
    intendedUses: [
      'Pretraining large language models',
      'Web-scale NLP research',
      'Linguistic and sociological studies of internet content',
      'Search engine research'
    ],
    potentialMisuses: [
      'Training models without additional safety filtering may result in harmful outputs',
      'Personal data of individuals may be included without explicit consent',
      'May contain copyrighted material',
      'Can encode and amplify social biases at scale'
    ],
    containsPII: true,
    sensitiveAttributes: ['personal-names', 'email-addresses', 'phone-numbers', 'location-data'],
    consentObtained: false,
    biases: {
      knownBiases: [
        'Heavy English-language bias (~50% of content)',
        'Overrepresentation of high-income countries',
        'Spam, adult, and low-quality content present despite filtering',
        'Political and cultural biases reflecting dominant internet demographics',
        'Temporal bias toward more recent content'
      ],
      mitigationSteps: 'Apply quality filters (CCNet, C4 pipeline). Use language detection and balance multilingual representation. Apply PII scrubbing. Combine with curated high-quality sources.'
    },
    ratings: { completeness: 60, consistency: 45, accuracy: 55, timeliness: 90 }
  }
];

function readData(): DataNutritionLabel[] {
  if (!fs.existsSync(DATA_FILE)) {
    fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
    fs.writeFileSync(DATA_FILE, JSON.stringify(SAMPLE_DATA, null, 2));
    return [...SAMPLE_DATA];
  }
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8')) as DataNutritionLabel[];
}

function writeData(data: DataNutritionLabel[]): void {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

export const store = {
  getAll(search?: string, tags?: string[]): DataNutritionLabel[] {
    let data = readData();
    if (search) {
      const q = search.toLowerCase();
      data = data.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.description.toLowerCase().includes(q) ||
          d.source.toLowerCase().includes(q) ||
          d.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    if (tags && tags.length > 0) {
      data = data.filter((d) => tags.some((t) => d.tags.includes(t)));
    }
    return data;
  },

  getById(id: string): DataNutritionLabel | undefined {
    return readData().find((d) => d.id === id);
  },

  create(input: CreateLabelInput): DataNutritionLabel {
    const data = readData();
    const now = new Date().toISOString();
    const label: DataNutritionLabel = { ...input, id: uuidv4(), createdAt: now, updatedAt: now };
    data.push(label);
    writeData(data);
    return label;
  },

  update(id: string, input: UpdateLabelInput): DataNutritionLabel | undefined {
    const data = readData();
    const idx = data.findIndex((d) => d.id === id);
    if (idx === -1) return undefined;
    data[idx] = { ...data[idx], ...input, updatedAt: new Date().toISOString() };
    writeData(data);
    return data[idx];
  },

  delete(id: string): boolean {
    const data = readData();
    const idx = data.findIndex((d) => d.id === id);
    if (idx === -1) return false;
    data.splice(idx, 1);
    writeData(data);
    return true;
  },

  getAllTags(): string[] {
    const data = readData();
    const tagSet = new Set<string>();
    data.forEach((d) => d.tags.forEach((t) => tagSet.add(t)));
    return Array.from(tagSet).sort();
  },
};

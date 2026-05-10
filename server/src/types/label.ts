export interface DatasetSize {
  value: number;
  unit: 'bytes' | 'KB' | 'MB' | 'GB' | 'TB';
}

export interface MissingDataInfo {
  hasMissing: boolean;
  percentage?: number;
  description?: string;
}

export interface BiasInfo {
  knownBiases: string[];
  mitigationSteps?: string;
}

export interface QualityRatings {
  completeness: number;
  consistency: number;
  accuracy: number;
  timeliness: number;
}

export interface DataNutritionLabel {
  id: string;
  createdAt: string;
  updatedAt: string;

  name: string;
  version: string;
  description: string;
  url?: string;
  license: string;
  tags: string[];

  source: string;
  creators: string[];
  dateCreated: string;
  dateUpdated?: string;
  fundedBy?: string;

  dataTypes: string[];
  formats: string[];
  size?: DatasetSize;
  numRecords?: number;
  numFields?: number;

  collectionMethod: string;
  collectionPeriodStart?: string;
  collectionPeriodEnd?: string;
  geographicCoverage?: string;

  preprocessingSteps: string;
  missingData: MissingDataInfo;

  intendedUses: string[];
  potentialMisuses: string[];
  containsPII: boolean;
  sensitiveAttributes: string[];
  consentObtained?: boolean;
  biases: BiasInfo;

  ratings: QualityRatings;
}

export type CreateLabelInput = Omit<DataNutritionLabel, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateLabelInput = Partial<CreateLabelInput>;

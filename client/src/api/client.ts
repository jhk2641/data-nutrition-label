import axios from 'axios';
import type { DataNutritionLabel, CreateLabelInput, UpdateLabelInput } from '../types/label';

const api = axios.create({ baseURL: '/api' });

export async function getLabels(search?: string, tags?: string[]): Promise<DataNutritionLabel[]> {
  const params: Record<string, string> = {};
  if (search) params.search = search;
  if (tags?.length) params.tags = tags.join(',');
  const { data } = await api.get<DataNutritionLabel[]>('/labels', { params });
  return data;
}

export async function getLabel(id: string): Promise<DataNutritionLabel> {
  const { data } = await api.get<DataNutritionLabel>(`/labels/${id}`);
  return data;
}

export async function createLabel(input: CreateLabelInput): Promise<DataNutritionLabel> {
  const { data } = await api.post<DataNutritionLabel>('/labels', input);
  return data;
}

export async function updateLabel(id: string, input: UpdateLabelInput): Promise<DataNutritionLabel> {
  const { data } = await api.put<DataNutritionLabel>(`/labels/${id}`, input);
  return data;
}

export async function deleteLabel(id: string): Promise<void> {
  await api.delete(`/labels/${id}`);
}

export async function getAllTags(): Promise<string[]> {
  const { data } = await api.get<string[]>('/labels/tags');
  return data;
}

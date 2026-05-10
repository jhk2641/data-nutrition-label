import { Router, Request, Response } from 'express';
import { store } from '../data/store.js';
import type { CreateLabelInput, UpdateLabelInput } from '../types/label.js';

const router = Router();

router.get('/', (req: Request, res: Response) => {
  const search = req.query.search as string | undefined;
  const tags = req.query.tags
    ? (req.query.tags as string).split(',').filter(Boolean)
    : undefined;
  res.json(store.getAll(search, tags));
});

router.get('/tags', (_req: Request, res: Response) => {
  res.json(store.getAllTags());
});

router.get('/:id', (req: Request, res: Response) => {
  const label = store.getById(req.params.id);
  if (!label) {
    res.status(404).json({ error: 'Label not found' });
    return;
  }
  res.json(label);
});

router.post('/', (req: Request, res: Response) => {
  const input = req.body as CreateLabelInput;
  if (!input.name || !input.description) {
    res.status(400).json({ error: 'name and description are required' });
    return;
  }
  const label = store.create(input);
  res.status(201).json(label);
});

router.put('/:id', (req: Request, res: Response) => {
  const input = req.body as UpdateLabelInput;
  const label = store.update(req.params.id, input);
  if (!label) {
    res.status(404).json({ error: 'Label not found' });
    return;
  }
  res.json(label);
});

router.delete('/:id', (req: Request, res: Response) => {
  const deleted = store.delete(req.params.id);
  if (!deleted) {
    res.status(404).json({ error: 'Label not found' });
    return;
  }
  res.status(204).send();
});

export default router;

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import labelsRouter from './routes/labels.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT ?? 3001;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.use('/api/labels', labelsRouter);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Data Nutrition Label API running on http://localhost:${PORT}`);
});

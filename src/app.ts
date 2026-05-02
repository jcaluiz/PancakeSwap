import express, { Request, Response } from 'express';
import healthRouter from './routes/health';

const app = express();

app.use(express.json());

// ── Routes ────────────────────────────────────────────────────────────────────
app.use('/api/health', healthRouter);

// Placeholder for any other existing / future routes
// app.use('/api/users', usersRouter);

// 404 handler – keeps existing routes safe
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Not Found' });
});

export default app;

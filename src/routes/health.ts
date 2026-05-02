import { Router, Request, Response } from 'express';
import * as healthService from '../services/healthService';
import { healthLogger } from '../middleware/logger';

const router = Router();

/**
 * GET /api/health
 *
 * Returns the operational status of the service.
 *
 * Required fields:
 *   status      – "ok" | "degraded"
 *   service     – static service name
 *   uptime      – process uptime in seconds (rounded)
 *   timestamp   – current ISO 8601 date-time string
 *
 * Bonus fields:
 *   responseTime – time taken to build this response (ms)   [Bonus #2]
 *   database     – dependency status                        [Bonus #1]
 */
router.get('/', healthLogger, async (_req: Request, res: Response) => {
  const start = process.hrtime.bigint(); // nanosecond precision

  const db = await healthService.checkDatabase();

  const overallStatus = db.status === 'down' ? 'degraded' : 'ok';

  const responseTimeMs = Number(process.hrtime.bigint() - start) / 1_000_000;

  return res.status(overallStatus === 'degraded' ? 503 : 200).json({
    status: overallStatus,
    service: 'realfraction-mvp',
    uptime: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
    responseTime: `${responseTimeMs.toFixed(2)}ms`, // Bonus #2
    database: db.status,                             // Bonus #1
  });
});

export default router;

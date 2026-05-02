/**
 * Middleware de logging para requisições ao health check.
 * Bonus #3 – Middleware Logging
 */
function healthLogger(req, res, next) {
  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;
    const log = {
      method: req.method,
      path: req.originalUrl,
      status: res.statusCode,
      responseTime: `${duration}ms`,
      timestamp: new Date().toISOString(),
    };
    console.log('[health-check]', JSON.stringify(log));
  });

  next();
}

module.exports = { healthLogger };

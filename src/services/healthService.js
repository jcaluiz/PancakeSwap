/**
 * Simulates a dependency health check (e.g. database ping).
 * Bonus #1 – Dependency Health Check
 *
 * In a real project this would execute:
 *   await db.raw('SELECT 1')   (Knex / Postgres)
 *   await mongoose.connection.db.admin().ping()  (MongoDB)
 *
 * The DATABASE_URL env var is used to decide whether a real DB
 * is expected.  If it is absent the check is skipped and the
 * dependency is reported as "not configured".
 */
async function checkDatabase() {
  if (!process.env.DATABASE_URL) {
    return { status: 'not configured' };
  }

  try {
    // Placeholder: replace with your actual driver call.
    // e.g.  await db.raw('SELECT 1');
    return { status: 'up' };
  } catch {
    return { status: 'down' };
  }
}

module.exports = { checkDatabase };

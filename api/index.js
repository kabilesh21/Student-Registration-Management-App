import { createApp } from '../server/src/app.js';
import { initializeDatabase, isDatabaseConfigured } from '../server/src/config/db.js';

const app = createApp();

let dbInitPromise = null;

function ensureDbInitialized() {
  if (!isDatabaseConfigured()) {
    return Promise.resolve();
  }
  if (!dbInitPromise) {
    dbInitPromise = initializeDatabase().catch((err) => {
      dbInitPromise = null;
      throw err;
    });
  }
  return dbInitPromise;
}

export default async function handler(req, res) {
  try {
    await ensureDbInitialized();
  } catch (err) {
    console.error('[Vercel API Init Error]', err.message);
  }
  return app(req, res);
}

import dotenv from 'dotenv';
import { createApp } from './app.js';
import { initializeDatabase, isDatabaseConfigured } from './config/db.js';

dotenv.config();

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  const app = createApp();

  if (isDatabaseConfigured()) {
    try {
      const dbInfo = await initializeDatabase();
      console.log(
        `[DB] Connected to ${dbInfo.host} (database: ${dbInfo.database}) and ensured "students" table.`,
      );
    } catch (err) {
      console.error('[DB] Initial connection failed:', err.message);
    }
  } else {
    console.warn(
      '[DB] Credentials not configured yet. Update server/.env with your TiDB Cloud URI or DB_* settings.',
    );
  }

  app.listen(PORT, () => {
    console.log(`[API] Student Management REST API listening on http://localhost:${PORT}`);
  });
}

startServer();

import dotenv from 'dotenv';
import { execSync } from 'child_process';
import fs from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..', '..');

// Resolve .env: check local first, then fall back to the main worktree's copy
const localEnv = path.join(projectRoot, '.env');
let envPath = localEnv;
if (!fs.existsSync(localEnv)) {
  try {
    const mainWorktree = execSync('git rev-parse --path-format=absolute --git-common-dir', { cwd: projectRoot, encoding: 'utf-8' }).trim();
    const mainEnv = path.join(path.dirname(mainWorktree), '.env');
    if (fs.existsSync(mainEnv)) envPath = mainEnv;
  } catch {}
}
dotenv.config({ path: envPath });

import express from 'express';
import cors from 'cors';
import { db } from './db/connection.js';
import healthRouter from './routes/health.js';

const app = express();
const PORT = process.env.PORT || 3002;

app.use(cors());
app.use(express.json());

// Serve React client in production
const clientDist = path.join(projectRoot, 'client', 'dist');
app.use(express.static(clientDist));

// API Routes
app.use('/api/health', healthRouter);

// Catch-all: serve index.html for client-side routing
app.get('*', (_req, res) => {
  res.sendFile(path.join(clientDist, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

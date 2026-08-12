import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);
const DATA_FILE  = path.join(__dirname, 'data.json');

// Fresh, empty database — no pre-seeded accounts
const INITIAL_DATA = {
  users: [],
  tasks: []
};

export const getDb = () => {
  if (!fs.existsSync(DATA_FILE)) {
    saveDb(INITIAL_DATA);
    return structuredClone(INITIAL_DATA);
  }
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return structuredClone(INITIAL_DATA);
  }
};

export const saveDb = (data) => {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving database:', err);
  }
};

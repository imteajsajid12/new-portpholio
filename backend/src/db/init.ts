import { createSchema } from './schema.js';
import { seedAdmin, seedDatabase } from './seed.js';

let initialized = false;

export function initDatabase(): void {
  if (initialized) return;
  createSchema();
  seedDatabase();
  seedAdmin();
  initialized = true;
}

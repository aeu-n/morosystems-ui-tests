import dotenv from 'dotenv';
import path from 'node:path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function optional(name: string, fallback: string): string {
  return process.env[name] ?? fallback;
}

function parseCities(raw: string): string[] {
  const list = raw.split(',').map((s) => s.trim()).filter(Boolean);
  if (list.length === 0) {
    throw new Error('PREFERRED_CITIES is empty after parsing');
  }
  return list;
}

export const env = {
  BASE_URL: required('BASE_URL'),
  PREFERRED_CITIES: parseCities(required('PREFERRED_CITIES')),
  HEADLESS: optional('HEADLESS', 'true') === 'true',
  SLOW_MO_MS: Number(optional('SLOW_MO_MS', '0')),
} as const;

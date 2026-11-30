import fs from 'node:fs';
import path from 'node:path';

/**
 * Loads environment settings.
 *   ENV=qa npm test     -> reads .env.qa
 *   npm test            -> reads .env
 * Variables already set in the shell / CI always win over file values.
 */
const envName = process.env.ENV;
const envFile = path.resolve(__dirname, '../..', envName ? `.env.${envName}` : '.env');
if (fs.existsSync(envFile)) process.loadEnvFile(envFile);
else if (envName) throw new Error(`ENV=${envName} was requested but ${envFile} does not exist`);

export const env = {
  name: envName ?? 'default',
  baseURL: process.env.BASE_URL ?? '',
  username: process.env.HROPAL_USERNAME ?? '',
  password: process.env.HROPAL_PASSWORD ?? '',
};

export const hasBaseURL = Boolean(env.baseURL);
export const hasCredentials = hasBaseURL && Boolean(env.username && env.password);

/** Where the logged-in browser state is stored by tests/auth.setup.ts */
export const AUTH_FILE = path.resolve(__dirname, '../..', 'playwright/.auth/user.json');

import { env } from '../src/config/env';

/** Accounts used by tests. Real credentials come from .env / CI secrets, never from this file. */
export const users = {
  default: { username: env.username, password: env.password },
  invalid: { username: 'qa_invalid_user', password: 'wrong-password' },
};

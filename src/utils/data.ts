/** Helpers for generating unique test data so runs don't collide. */

export const uniqueId = (prefix = 'qa') =>
  `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

export const uniqueEmail = (prefix = 'qa') => `${uniqueId(prefix)}@example.com`;

export const randomDigits = (length: number) =>
  Array.from({ length }, () => Math.floor(Math.random() * 10)).join('');

/** Date as YYYY-MM-DD, offset by a number of days from today. */
export const isoDate = (offsetDays = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
};

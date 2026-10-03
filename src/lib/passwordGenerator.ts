/**
 * Password generation utility for temporary admin invites.
 * Generates secure passwords meeting backend requirements: min 8 chars, mix of upper/lower/digit/special
 * Pattern: "Gubaye@" + 5 random alphanumeric + 2-digit year suffix (e.g., "Gubaye@aB3x26")
 */

const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
const DIGITS = '0123456789';

/**
 * Generate a secure temporary password meeting backend requirements
 * @returns 12-character password: "Gubaye@" + random 5 chars + "26" (year)
 */
export function generateTemporaryPassword(): string {
  const prefix = 'Gubaye@';
  const year = new Date().getFullYear().toString().slice(-2); // "26" from 2026

  // Generate 5 random chars ensuring mix of upper, lower, digit
  let randomChars = '';
  randomChars += UPPERCASE[Math.floor(Math.random() * UPPERCASE.length)];
  randomChars += LOWERCASE[Math.floor(Math.random() * LOWERCASE.length)];
  randomChars += DIGITS[Math.floor(Math.random() * DIGITS.length)];

  // Fill remaining 2 chars from mixed charset
  const allChars = UPPERCASE + LOWERCASE + DIGITS;
  for (let i = 0; i < 2; i++) {
    randomChars += allChars[Math.floor(Math.random() * allChars.length)];
  }

  // Shuffle the random chars to avoid predictable patterns
  const shuffled = randomChars
    .split('')
    .sort(() => Math.random() - 0.5)
    .join('');

  return prefix + shuffled + year;
}

/**
 * Validate password meets backend requirements
 * @param password - Password to validate
 * @returns true if valid, false otherwise
 */
export function validatePassword(password: string): boolean {
  if (!password || password.length < 8) return false;
  if (!/[A-Z]/.test(password)) return false; // Has uppercase
  if (!/[a-z]/.test(password)) return false; // Has lowercase
  if (!/\d/.test(password)) return false; // Has digit
  return true;
}

/**
 * Get password requirements text
 * @returns String describing password requirements
 */
export function getPasswordRequirements(): string {
  return 'Min 8 characters, with uppercase, lowercase, and numbers';
}

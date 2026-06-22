import { SANITIZE_MAX_CHARS } from './constants'

/**
 * Strips HTML tags and trims the input to a safe maximum length.
 * Used server-side before forwarding user text to the AI model.
 */
export function sanitizeInput(text: string): string {
  return text
    .replace(/<[^>]*>/g, '') // remove HTML tags
    .replace(/[<>]/g, '')    // remove any stray angle brackets
    .trim()
    .slice(0, SANITIZE_MAX_CHARS)
}

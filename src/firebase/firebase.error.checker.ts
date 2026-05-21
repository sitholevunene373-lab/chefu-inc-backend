export function isFirebaseError(error: unknown): error is { code?: string; message?: string } {
  return typeof error === 'object' && error !== null;
}
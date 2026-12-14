
/**
 * Normalize backend API and network errors into a consistent structure for UI components.
 *
 * @param {any} error - The caught error (typically an AxiosError)
 * @returns {{ message: string, status: number | null, fieldErrors: Record<string, string> }}
 */
export const normalizeError = (error) => {
  const normalized = {
    message: 'An unexpected error occurred. Please try again.',
    status: null,
    fieldErrors: {},
  };

  if (!error) return normalized;

  if (error.response) {
    const { status, data } = error.response;
    normalized.status = status ?? null;

    if (data && typeof data === 'object') {
      if (typeof data.message === 'string' && data.message.trim()) {
        normalized.message = data.message;
      }

      if (Array.isArray(data.errors)) {
        data.errors.forEach((err) => {
          if (
            err &&
            typeof err.field === 'string' &&
            err.field.trim()
          ) {
            normalized.fieldErrors[err.field] =
              typeof err.message === 'string'
                ? err.message
                : 'Invalid value.';
          }
        });
      }
    }
  } else if (error.request) {
    normalized.message =
      'The server is currently unreachable. Please check your connection and try again.';
  } else if (typeof error.message === 'string' && error.message.trim()) {
    normalized.message = error.message;
  }

  return normalized;
};

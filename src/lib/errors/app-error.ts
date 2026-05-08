export class AppError extends Error {
  constructor(
    message: string,
    public code = 'APP_ERROR',
  ) {
    super(message);
  }
}

export function safeErrorMessage(error: unknown) {
  if (error instanceof Error) return error.message;
  return 'Something went wrong. Please try again.';
}

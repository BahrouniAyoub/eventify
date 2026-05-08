export const logger = {
  info: (...args: unknown[]) => {
    if (__DEV__) console.info(...args);
  },
  warn: (...args: unknown[]) => console.warn(...args),
  error: (...args: unknown[]) => console.error(...args),
};

export const notifyError = (context: unknown, error?: unknown) => {
  console.error(context, error);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('app:error', {
      detail: { context: typeof context === 'string' ? context : 'Request Failed' },
    }));
  }
};

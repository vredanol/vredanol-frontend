export async function enableMocking() {
  if (!import.meta.env.DEV) {
    return;
  }

  const { mockWorker } = await import('./worker');

  return mockWorker.start({
    onUnhandledRequest: 'bypass',
  });
}

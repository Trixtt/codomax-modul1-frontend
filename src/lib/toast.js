let toastId = 0;
const listeners = new Set();

export function showToast(message, type = 'success') {
  const id = ++toastId;
  listeners.forEach((fn) => fn({ id, message, type }));
  setTimeout(() => {
    listeners.forEach((fn) => fn((prev) => prev?.id === id ? null : prev));
  }, 3000);
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

const listeners = new Set();

export const eventBus = {
  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
  emit(text) {
    const item = { id: Date.now() + Math.random(), text };
    listeners.forEach((fn) => fn(item));
  },
};

export function checkAvailability(book) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(book.available ? "Disponível na estante A3" : "Indisponível no momento");
    }, 1000);
  });
}

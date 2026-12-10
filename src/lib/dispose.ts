/* The animation engines were written as page-lifetime scripts: they attach listeners to window/document
   once. This records the listeners an engine adds while it initialises so React can remove them again
   when the component unmounts (e.g. during development hot reloads). */
export function trackGlobalListeners(init: () => void): () => void {
  const targets: Array<Window | Document> = [window, document];
  const added: Array<[Window | Document, string, EventListenerOrEventListenerObject, boolean | AddEventListenerOptions | undefined]> = [];
  const originals = targets.map((t) => t.addEventListener);
  targets.forEach((t, i) => {
    t.addEventListener = ((type: string, fn: EventListenerOrEventListenerObject, opts?: boolean | AddEventListenerOptions) => {
      added.push([t, type, fn, opts]);
      return originals[i].call(t, type, fn, opts);
    }) as typeof t.addEventListener;
  });
  try {
    init();
  } finally {
    targets.forEach((t, i) => {
      t.addEventListener = originals[i];
    });
  }
  return () => added.forEach(([t, type, fn, opts]) => t.removeEventListener(type, fn, opts));
}

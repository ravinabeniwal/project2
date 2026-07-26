import { useState, useCallback, useRef } from 'react';

let idCounter = 0;

// Small self-contained toast queue: each call to showToast() pushes a
// message with an auto-dismiss timer. Kept as a hook (not a global
// singleton) so it stays easy to test and doesn't leak between pages.
export default function useToast() {
  const [toasts, setToasts] = useState([]);
  const timers = useRef({});

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
    clearTimeout(timers.current[id]);
    delete timers.current[id];
  }, []);

  const showToast = useCallback(
    (message, type = 'success', duration = 3500) => {
      const id = ++idCounter;
      setToasts((prev) => [...prev, { id, message, type }]);
      timers.current[id] = setTimeout(() => dismiss(id), duration);
    },
    [dismiss]
  );

  return { toasts, showToast, dismiss };
}

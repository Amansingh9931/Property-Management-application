import { useCallback, useEffect, useState } from "react";
import { ToastContext } from "./toast-context.js";

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  const notify = useCallback((message, tone = "success") => {
    setToast({ id: Date.now(), message, tone });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  return (
    <ToastContext.Provider value={notify}>
      {children}
      {toast && (
        <div
          className={`app-toast ${toast.tone}`}
          role="status"
          aria-live="polite"
          key={toast.id}
        >
          <span aria-hidden="true">{toast.tone === "error" ? "!" : "✓"}</span>
          {toast.message}
        </div>
      )}
    </ToastContext.Provider>
  );
}


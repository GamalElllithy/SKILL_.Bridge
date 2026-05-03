import { startTransition, useEffect, useState } from "react";

export function useAsyncData(loader, dependencies = []) {
  const [state, setState] = useState({
    data: null,
    error: null,
    isLoading: true
  });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function run() {
      setState((current) => ({
        ...current,
        isLoading: true,
        error: null
      }));

      try {
        const next = await loader();
        if (!cancelled) {
          setState({
            data: next.data,
            error: null,
            isLoading: false
          });
        }
      } catch (error) {
        if (!cancelled) {
          setState({
            data: null,
            error,
            isLoading: false
          });
        }
      }
    }

    run();

    // Prevent stale responses from overwriting newer state after unmount or reload.
    return () => {
      cancelled = true;
    };
  }, [loader, reloadKey, ...dependencies]);

  function reload() {
    startTransition(() => {
      setReloadKey((value) => value + 1);
    });
  }

  return { ...state, reload };
}

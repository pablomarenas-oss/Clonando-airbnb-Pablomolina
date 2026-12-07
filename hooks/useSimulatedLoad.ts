"use client";

import { useEffect, useState } from "react";

// Simula una petición: carga al montar (y cuando cambia `key`).
export const useSimulatedLoad = <T,>(key: string, load: () => T, delay = 1000) => {
  const [result, setResult] = useState<{ key: string; data: T } | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setResult({ key, data: load() }), delay);
    return () => clearTimeout(timer);
    // `load` se omite a propósito: solo `key` decide cuándo recargar.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, delay]);

  const isLoading = result?.key !== key;
  return { data: isLoading ? undefined : result.data, isLoading };
};

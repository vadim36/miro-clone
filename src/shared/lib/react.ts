import { useCallback, useEffect, useState, type RefCallback } from "react";

export function useInfinityScroll(fetchNextPage: () => unknown) {
  const cursorRef: RefCallback<HTMLDivElement> = useCallback(
    (el) => {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            fetchNextPage();
          }
        },
        { threshold: 0.5 },
      );

      if (el) {
        observer.observe(el);

        return () => {
          observer.disconnect();
        };
      }
    },
    [fetchNextPage],
  );

  return cursorRef;
}

export function useDebouncedValue<T>(data: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(data);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(data), delay);
    return () => clearTimeout(timer);
  }, [data, delay]);

  return debouncedValue;
}

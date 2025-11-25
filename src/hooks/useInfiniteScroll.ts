import { useEffect, useRef, type RefObject } from 'react';

interface UseInfiniteScrollOptions {
  isLoading: boolean;
  isLoadingMore: boolean;
  error: string | null;
  onLoadMore: () => void | Promise<void>;
  hasData?: boolean; // Allow retry on error if data exists
  rootMargin?: string;
  threshold?: number;
}

export function useInfiniteScroll<T extends HTMLElement = HTMLElement>({
  isLoading,
  isLoadingMore,
  error,
  onLoadMore,
  hasData = false,
  rootMargin = '0px',
  threshold = 0.1,
}: UseInfiniteScrollOptions): RefObject<T> {
  const sentinelRef = useRef<T>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;

    // Don't observe if loading or loading more
    // Allow observation on error only if we have data (for retry)
    if (!sentinel || isLoading || isLoadingMore || (error && !hasData)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          onLoadMore();
        }
      },
      {
        root: null,
        rootMargin,
        threshold,
      }
    );

    observer.observe(sentinel);

    return () => {
      observer.unobserve(sentinel);
    };
  }, [
    isLoading,
    isLoadingMore,
    error,
    hasData,
    onLoadMore,
    rootMargin,
    threshold,
  ]);

  return sentinelRef as RefObject<T>;
}

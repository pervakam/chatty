import { onMounted, onUnmounted, watch, type Ref } from "vue";

interface UseInfiniteScrollOptions {
  hasMore: Ref<boolean>;
  isLoading: Ref<boolean>;
  onLoadMore: () => void;
  root?: Ref<HTMLElement | null>;
}

export function useInfiniteScroll(
  target: Ref<HTMLElement | null>,
  { hasMore, isLoading, onLoadMore, root }: UseInfiniteScrollOptions,
) {
  let observer: IntersectionObserver | null = null;

  function createObserver() {
    observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting && hasMore.value && !isLoading.value) {
          onLoadMore();
        }
      },
      { root: root?.value ?? null, rootMargin: "200px" },
    );
  }

  onMounted(() => {
    if (!target.value) return;
    createObserver();
    observer?.observe(target.value);
  });

  onUnmounted(() => {
    observer?.disconnect();
  });

  watch(target, (el, oldEl) => {
    if (oldEl && observer) observer.unobserve(oldEl);
    if (el && observer) observer.observe(el);
  });
}

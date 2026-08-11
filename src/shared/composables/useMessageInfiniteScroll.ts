import { nextTick, type Ref } from "vue";

export function useMessageInfiniteScroll(
  scrollContainer: Ref<HTMLElement | null>,
) {
  let previousScrollHeight = 0;

  function beforePrepend() {
    if (!scrollContainer.value) return;
    previousScrollHeight = scrollContainer.value.scrollHeight;
  }

  async function afterPrepend() {
    await nextTick();
    const el = scrollContainer.value;
    if (!el) return;
    const heightDiff = el.scrollHeight - previousScrollHeight;
    el.scrollTop += heightDiff;
  }

  return { beforePrepend, afterPrepend };
}

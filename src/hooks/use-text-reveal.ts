import { useEffect, useRef } from "react";

/** Progressive enhancement: text stays readable without JavaScript or motion. */
export function useTextReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !window.IntersectionObserver) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const candidates = Array.from(root.querySelectorAll<HTMLElement>(
      "h1, h2, h3, p, li, [data-text-reveal], #sorotan a",
    ));
    // Animate a text block only once, never both a list item and its children.
    const elements = candidates.filter((element) =>
      !element.parentElement?.closest("li, [data-text-reveal], #sorotan a"),
    );
    const reveal = (element: HTMLElement) => {
      element.dataset["reveal"] = "visible";
    };
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || !(entry.target instanceof HTMLElement)) continue;
        reveal(entry.target);
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -15% 0px", threshold: 0.15 });

    const siblings = new Map<Element, number>();
    for (const element of elements) {
      const parent = element.parentElement;
      const order = parent ? (siblings.get(parent) ?? 0) : 0;
      if (parent) siblings.set(parent, order + 1);
      element.style.setProperty("--reveal-delay", `${Math.min(order, 3) * 70}ms`);
      if (motion.matches) reveal(element);
      else {
        element.dataset["reveal"] = "pending";
      }
    }

    // Commit the hidden starting styles before observing, including fast anchor scrolls.
    // Otherwise the browser can merge pending and visible into the same paint.
    if (!motion.matches) {
      root.getBoundingClientRect();
      elements.forEach((element) => observer.observe(element));
    }

    const finish = () => {
      if (!motion.matches) return;
      observer.disconnect();
      elements.forEach(reveal);
    };
    const onFocus = (event: FocusEvent) => {
      if (!(event.target instanceof HTMLElement)) return;
      const block = event.target.closest<HTMLElement>("[data-reveal]");
      if (block) reveal(block);
    };
    motion.addEventListener("change", finish);
    root.addEventListener("focusin", onFocus);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", finish);
      root.removeEventListener("focusin", onFocus);
      for (const element of elements) {
        delete element.dataset["reveal"];
        element.style.removeProperty("--reveal-delay");
      }
    };
  }, []);

  return ref;
}
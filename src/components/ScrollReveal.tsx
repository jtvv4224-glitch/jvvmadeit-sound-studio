import { useEffect } from "react";

/**
 * Watches every element carrying a `data-reveal` attribute and adds
 * `is-revealed` once it scrolls into view, which triggers the reveal
 * animations defined in index.css.
 *
 * Usage on any element:
 *   data-reveal="up" | "left" | "right" | "fade"
 * Optional stagger:
 *   style={{ "--rd": "120ms" } as React.CSSProperties}
 *
 * A MutationObserver picks up elements that mount later (product cards
 * after the Shopify fetch, route changes, etc.), so this only needs to
 * be mounted once in App.
 */
export const ScrollReveal = () => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -8% 0px" },
    );

    const observe = (root: ParentNode) => {
      root
        .querySelectorAll?.("[data-reveal]:not(.is-revealed)")
        .forEach((el) => io.observe(el));
    };

    observe(document.body);

    const mo = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        mutation.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches("[data-reveal]:not(.is-revealed)")) io.observe(node);
          observe(node);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
};

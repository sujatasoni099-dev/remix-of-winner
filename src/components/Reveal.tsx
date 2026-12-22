import { useEffect, useRef, type ReactNode } from "react";

export function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    // Above-the-fold content and no-JavaScript renders always stay visible.
    if (element.getBoundingClientRect().top < window.innerHeight) return;
    element.dataset['reveal'] = "pending";
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) { element.dataset['reveal'] = "visible"; observer.disconnect(); }
    }, { threshold: 0.05 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className="reveal">{children}</div>;
}

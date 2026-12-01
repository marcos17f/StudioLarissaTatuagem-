/**
 * Rolagem suave com curva cosseno (ease-in-out), respeitando
 * a preferência de movimento reduzido do sistema operacional.
 */
export function smoothScrollTo(target: string | number, duration = 850): void {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const startY = window.scrollY;

  let targetY = 0;
  if (typeof target === "number") {
    targetY = target;
  } else {
    const element = document.querySelector<HTMLElement>(target);
    if (!element) return;
    const headerOffset = 76;
    targetY = Math.max(0, element.getBoundingClientRect().top + startY - headerOffset);
  }

  if (reduced || Math.abs(targetY - startY) < 2) {
    window.scrollTo({ top: targetY, behavior: "instant" });
    return;
  }

  const startTime = performance.now();
  const distance = targetY - startY;

  const step = (now: number) => {
    const progress = Math.min(1, (now - startTime) / duration);
    const eased = 0.5 - Math.cos(progress * Math.PI) / 2;
    window.scrollTo({ top: startY + distance * eased, behavior: "instant" });
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  };

  requestAnimationFrame(step);
}

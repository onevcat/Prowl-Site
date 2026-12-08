// Module scripts can run before the page's stylesheets apply: Safari does this when the
// scripts are cached and a stylesheet is not (for example /zh/'s font CSS on the first
// visit). Measuring then reads unstyled boxes, and GSAP keeps the values it reads.
export function stylesReady(): Promise<void> {
  const pending = Array.from(document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')).filter(
    (link) => !link.sheet,
  );
  return Promise.all(
    pending.map(
      (link) =>
        new Promise<void>((resolve) => {
          link.addEventListener("load", () => resolve(), { once: true });
          link.addEventListener("error", () => resolve(), { once: true });
        }),
    ),
  ).then(() => undefined);
}

// The viewport height with the browser toolbars shown (100svh). Mobile Safari changes
// innerHeight as its toolbar collapses; pin lengths built on it make the page jump.
let probe: HTMLElement | null = null;
export function stableViewportHeight(): number {
  if (!probe) {
    probe = document.createElement("div");
    probe.setAttribute("aria-hidden", "true");
    probe.style.cssText = "position:fixed;top:0;left:0;width:0;height:100vh;height:100svh;visibility:hidden;pointer-events:none";
    document.body.append(probe);
  }
  return probe.offsetHeight || window.innerHeight;
}

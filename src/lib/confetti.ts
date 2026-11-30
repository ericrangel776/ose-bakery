// Little sprinkle burst shown when something is added to the cart.
// Pure DOM + Web Animations API, so it never re-renders React.

const COLORS = ["#D6336C", "#D9A045", "#6CC3A0", "#7AA7E8", "#F2A6BF", "#3B2216"];

let lastPointer: { x: number; y: number } | null = null;

if (typeof window !== "undefined") {
  window.addEventListener(
    "pointerdown",
    (e) => {
      lastPointer = { x: e.clientX, y: e.clientY };
    },
    { capture: true, passive: true },
  );
}

export function sprinkleBurst(x = lastPointer?.x, y = lastPointer?.y, count = 18) {
  if (x == null || y == null) return;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    const dot = i % 5 === 0;
    Object.assign(el.style, {
      position: "fixed",
      left: `${x}px`,
      top: `${y}px`,
      width: dot ? "7px" : "14px",
      height: dot ? "7px" : "5px",
      borderRadius: dot ? "50%" : "3px",
      background: COLORS[i % COLORS.length],
      pointerEvents: "none",
      zIndex: "9999",
    });
    document.body.appendChild(el);

    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
    const dist = 50 + Math.random() * 60;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist - 30;
    const spin = (Math.random() - 0.5) * 720;

    el.animate(
      [
        { transform: "translate(-50%, -50%) rotate(0deg)", opacity: 1 },
        {
          transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(${spin / 2}deg)`,
          opacity: 1,
          offset: 0.6,
        },
        {
          transform: `translate(calc(-50% + ${dx * 1.1}px), calc(-50% + ${dy + 60}px)) rotate(${spin}deg)`,
          opacity: 0,
        },
      ],
      { duration: 800 + Math.random() * 300, easing: "cubic-bezier(.2,.7,.3,1)" },
    ).onfinish = () => el.remove();
  }
}

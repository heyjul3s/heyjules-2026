import Lenis from "../assets/vendor/lenis.mjs";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(any-pointer: fine)");
let scroll = null;

function updateScrolling() {
  if (scroll) {
    scroll.destroy();
    scroll = null;
  }

  if (reducedMotion.matches || !finePointer.matches) {
    return;
  }

  scroll = new Lenis({
    anchors: { offset: -24 },
    autoRaf: true,
    // Lower values give wheel and trackpad input a longer, more noticeable glide.
    lerp: 0.1,
    smoothWheel: true,
    stopInertiaOnNavigate: true,
    syncTouch: false,
  });
}

reducedMotion.addEventListener("change", updateScrolling);
finePointer.addEventListener("change", updateScrolling);
updateScrolling();

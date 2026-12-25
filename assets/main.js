const root = document.documentElement;

document.querySelector(".theme").addEventListener("click", () => {
  const current = root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  root.dataset.theme = current === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch {}
});

const metrics = document.querySelector(".metrics");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    metrics.classList.add("in");
    observer.disconnect();
  }, { threshold: 0.2 });
  observer.observe(metrics);
} else {
  metrics.classList.add("in");
}

// Types and erases each role in turn. The HTML already holds the first one,
// so the line reads correctly without scripts or with reduced motion.
const roles = ["a Senior SDET", "a QA Automation Engineer", "an AI-Augmented Quality Engineer"];
const typed = document.querySelector(".typed");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let role = 0;
let length = roles[0].length;
let erasing = true;

function step() {
  if (reducedMotion.matches) {
    typed.textContent = roles[0];
    return;
  }
  length += erasing ? -1 : 1;
  typed.textContent = roles[role].slice(0, length);
  let delay = erasing ? 40 : 75;
  if (erasing && length === 0) {
    erasing = false;
    role = (role + 1) % roles.length;
    delay = 300;
  } else if (!erasing && length === roles[role].length) {
    erasing = true;
    delay = 2000;
  }
  setTimeout(step, delay);
}
setTimeout(step, 2000);

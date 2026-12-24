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

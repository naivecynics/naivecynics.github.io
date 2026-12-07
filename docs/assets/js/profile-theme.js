(() => {
  const root = document.documentElement;
  const preference = window.matchMedia("(prefers-color-scheme: dark)");
  const key = "theme";
  let saved;
  try {
    saved = localStorage.getItem(key);
  } catch {}
  let explicit = saved === "light" || saved === "dark";
  let button;

  function apply(theme) {
    root.dataset.theme = theme;
    const label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
    if (button) {
      button.title = label;
      button.setAttribute("aria-label", label);
    }
  }

  const systemTheme = () => preference.matches ? "dark" : "light";
  apply(explicit ? saved : systemTheme());

  preference.addEventListener("change", () => {
    if (!explicit) apply(systemTheme());
  });

  document.addEventListener("DOMContentLoaded", () => {
    button = document.getElementById("light-toggle");
    if (!button) return;
    apply(root.dataset.theme);
    button.addEventListener("click", () => {
      explicit = true;
      apply(root.dataset.theme === "dark" ? "light" : "dark");
      try {
        localStorage.setItem(key, root.dataset.theme);
      } catch {}
    });
  });
})();

(() => {
  const key = "raja-portfolio-theme";
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  let preference;

  try {
    preference = localStorage.getItem(key);
  } catch {
    // The switch still works for this page when browser storage is unavailable.
  }

  const root = document.documentElement;
  const activeTheme = () => {
    if (preference === "light" || preference === "dark") return preference;
    return system.matches ? "dark" : "light";
  };

  root.dataset.theme = activeTheme();

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".theme-toggle");

    const applyTheme = () => {
      const theme = activeTheme();
      root.dataset.theme = theme;
      button.setAttribute("aria-pressed", String(theme === "dark"));
      button.title = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
    };

    button.addEventListener("click", () => {
      preference = activeTheme() === "dark" ? "light" : "dark";
      applyTheme();
      try {
        localStorage.setItem(key, preference);
      } catch {
        // Keep the current choice in memory.
      }
    });

    system.addEventListener("change", applyTheme);
    applyTheme();
    button.hidden = false;
  });
})();

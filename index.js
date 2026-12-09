(function () {
  var storageKey = "preferred-theme";
  var root = document.documentElement;
  var preferredTheme = window.matchMedia("(prefers-color-scheme: dark)");
  var themeMotion = window.matchMedia(
    "(prefers-reduced-motion: no-preference) and (forced-colors: none)"
  );
  var toggle;
  var themeAnimation;

  function getSavedTheme() {
    try {
      return window.localStorage.getItem(storageKey);
    } catch (_error) {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      window.localStorage.setItem(storageKey, theme);
    } catch (_error) {
      return;
    }
  }

  function getSystemTheme() {
    return preferredTheme.matches ? "dark" : "light";
  }

  function setTheme(theme) {
    var nextTheme = theme || getSystemTheme();
    var isDark = nextTheme === "dark";

    root.dataset.theme = nextTheme;

    if (toggle) {
      toggle.setAttribute("aria-pressed", String(isDark));
      toggle.querySelector("[data-theme-label]").textContent = isDark
        ? "Dark"
        : "Light";
    }
  }

  setTheme(getSavedTheme());

  function bindPageControls() {
    var year = document.querySelector("[data-current-year]");
    toggle = document.querySelector("[data-theme-toggle]");
    setTheme(root.dataset.theme);

    if (year) {
      year.textContent = String(new Date().getFullYear());
    }

    if (toggle) {
      toggle.addEventListener("click", function () {
        var nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
        setTheme(nextTheme);
        saveTheme(nextTheme);

        themeAnimation?.cancel();
        if (themeMotion.matches) {
          themeAnimation = document.body.animate(
            [
              { backgroundColor: "color-mix(in srgb, var(--paper) 94%, var(--ink))" },
              { backgroundColor: "var(--paper)" },
            ],
            { duration: 180, easing: "ease-out" }
          );
        }
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindPageControls, {
      once: true,
    });
  } else {
    bindPageControls();
  }

  preferredTheme.addEventListener("change", function () {
    if (!getSavedTheme()) {
      setTheme();
    }
  });
})();

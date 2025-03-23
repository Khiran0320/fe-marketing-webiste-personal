import { useEffect, useCallback } from "react";

export default function ThemeSwitcher() {
  const applyDarkModeStyles = useCallback(() => {
    document.body.style.backgroundColor = "#000";
    const svg = document.querySelector('svg');
    const header = document.querySelector('header');
    
    if (svg) {
      svg.classList.add("logos_dark");
      svg.classList.remove("logos_light");
    }
    
    if (header) {
      header.classList.add("dark-mode", "darkBG");
      header.classList.remove("navbar-light", "lightBG");
    }
  }, []);

  const applyLightModeStyles = useCallback(() => {
    document.body.style.backgroundColor = "#fff";
    const svg = document.querySelector('svg');
    const header = document.querySelector('header');
    
    if (svg) {
      svg.classList.add("logos_light");
      svg.classList.remove("logos_dark");
    }
    
    if (header) {
      header.classList.add("navbar-light", "lightBG");
      header.classList.remove("dark-mode", "darkBG");
    }
  }, []);

  const applyThemeMode = useCallback((isDarkMode) => {
    const root = document.documentElement;
    
    if (isDarkMode) {
      root.classList.add("dark-mode");
      applyDarkModeStyles();
      window.localStorage.setItem("mode", "dark");
    } else {
      root.classList.remove("dark-mode");
      applyLightModeStyles();
      window.localStorage.setItem("mode", "light");
    }
  }, [applyDarkModeStyles, applyLightModeStyles]);

  useEffect(() => {
    const modeSwitch = document.querySelector('[data-bs-toggle="mode"]');
    if (!modeSwitch) return;

    const checkbox = modeSwitch.querySelector(".form-check-input");
    if (!checkbox) return;

    const savedMode = window.localStorage.getItem("mode");
    const isDarkMode = savedMode === "dark";
    
    checkbox.checked = isDarkMode;
    applyThemeMode(isDarkMode);

    const handleModeSwitch = () => {
      applyThemeMode(checkbox.checked);
    };
    
    modeSwitch.addEventListener("click", handleModeSwitch);

    return () => {
      modeSwitch.removeEventListener("click", handleModeSwitch);
    };
  }, [applyThemeMode]);

  return (
    <div className="form-check form-switch mode-switch pe-lg-1 ms-auto me-4" data-bs-toggle="mode" style={{ marginTop: "3px" }}>
      <input type="checkbox" className="form-check-input pointer" id="theme-mode" />
      <label className="form-check-label d-none d-sm-block" htmlFor="theme-mode">
        <i className="bx bx-sun fs-xl"></i>
      </label>
      <label className="form-check-label d-none d-sm-block" htmlFor="theme-mode">
        <i className="bx bx-moon fs-xl"></i>
      </label>
    </div>
  );
}
import { useEffect, useRef } from "react";

export default function ThemeSwitcher() {
  const modeSwitchRef = useRef(null);
  const checkboxRef = useRef(null);

  useEffect(() => {
    const modeSwitch = modeSwitchRef.current;
    const checkbox = checkboxRef.current;
    const root = document.documentElement;
    const mode = window.localStorage.getItem("mode");

    // Apply mode based on localStorage
    if (mode === "dark") {
      root.classList.add("dark-mode");
      checkbox.checked = true;
      applyDarkModeStyles();
    } else {
      root.classList.remove("dark-mode");
      checkbox.checked = false;
      applyLightModeStyles();
    }

    // Event listener for switching modes
    const handleModeSwitch = () => {
      if (checkbox.checked) {
        root.classList.add("dark-mode");
        applyDarkModeStyles();
        window.localStorage.setItem("mode", "dark");
      } else {
        root.classList.remove("dark-mode");
        applyLightModeStyles();
        window.localStorage.setItem("mode", "light");
      }
    };

    modeSwitch.addEventListener("click", handleModeSwitch);

    // Cleanup function to remove event listener
    return () => {
      modeSwitch.removeEventListener("click", handleModeSwitch);
    };
  }, []);

  const applyDarkModeStyles = () => {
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
  };

  const applyLightModeStyles = () => {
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
  };

  return (
    <div
      className="form-check form-switch mode-switch pe-lg-1 ms-auto me-4"
      data-bs-toggle="mode"
      style={{ marginTop: "3px" }}
      ref={modeSwitchRef}
    >
      <input
        type="checkbox"
        className="form-check-input pointer"
        id="theme-mode"
        ref={checkboxRef}
      />
      <label className="form-check-label d-none d-sm-block" htmlFor="theme-mode">
        <i className="bx bx-sun fs-xl"></i>
      </label>
      <label className="form-check-label d-none d-sm-block" htmlFor="theme-mode">
        <i className="bx bx-moon fs-xl"></i>
      </label>
    </div>
  );
}


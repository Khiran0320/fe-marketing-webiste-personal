import { useEffect } from "react";

export default function ThemeSwitcher() {
  useEffect(function mount() {
    let modeSwitch = document.querySelector('[data-bs-toggle="mode"]');
    if (modeSwitch === null) return;
    let checkbox = modeSwitch.querySelector(".form-check-input");

    let mode = window.localStorage.getItem("mode"),
      root = document.getElementsByTagName("html")[0];
    if (mode !== undefined && mode === "dark") {
      root.classList.add("dark-mode");
    
    }

    if (mode === "dark") {
      checkbox.checked = true;
    } else {
      checkbox.checked = false;
    }

    modeSwitch.addEventListener("click", (e) => {
      if (root) {
        if (checkbox.checked) {
          root.classList.add("dark-mode");
          applyDarkModeStyles(); 
          window.localStorage.setItem("mode", "dark");
        } else {
          applyLightModeStyles()
          root.classList.remove("dark-mode");
          window.localStorage.setItem("mode", "light");
        }
      }
    });
  });

  const applyDarkModeStyles = () => {
    document.body.style.backgroundColor = "#000";
    document.querySelector('svg').classList.add("logos_dark")
    document.querySelector('svg').classList.remove("logos_light")
    document.querySelector('header').classList.add("dark-mode")
    document.querySelector('header').classList.add("darkBG")
    document.querySelector('header').classList.remove("navbar-light")
    document.querySelector('header').classList.remove("lightBG")
  };
  const applyLightModeStyles = () => {
    document.body.style.backgroundColor = "#fff";
    document.querySelector('svg').classList.add("logos_light")
     document.querySelector('svg').classList.remove("logos_dark")
    document.querySelector('header').classList.add("navbar-light")
    document.querySelector('header').classList.add("lightBG")
    document.querySelector('header').classList.remove("dark-mode")
    document.querySelector('header').classList.remove("darkBG")
  };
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

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import ThemeSwitcher from "../fragments/theme-switcher";
import styles from "../styles/Header.module.css";

export default function Header() {
  const [scroll, setScroll] = useState(false);
  useEffect(() => {
    window.addEventListener("scroll", () => {
      setScroll(window.scrollY > 600);
    });
  }, []);

  return (
    <header className={`header navbar navbar-expand-lg navbar-light position-absolute navbar-sticky ${scroll ? "navbar-stuck" : ""} `}>
      <div className="container px-3">
        <Link href="/" passHref>
          <a className="navbar-brand pe-3">
            <Image src="/assets/img/fineqia_blue.png" width="64" height="64" alt="Fineqia" />
            <span className={styles.company}>Fineqia</span>
          </a>
        </Link>
        <div id="navbarNav" className="offcanvas offcanvas-end">
          <div className="offcanvas-header border-bottom">
            <h5 className="offcanvas-title">Menu</h5>
            <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
          </div>
          <div className="offcanvas-body">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link href="/" passHref>
                  <span className="nav-link pointer">Investor Relations</span>
                </Link>
              </li>
              <li className="nav-item">
                <Link href="/about" passHref>
                  <span className="nav-link pointer">About</span>
                </Link>
              </li>
              <li className="nav-item">
                <Link href="/" passHref>
                  <span className="nav-link pointer">Services</span>
                </Link>
              </li>
              <li className="nav-item">
                <Link href="/" passHref>
                  <span className="nav-link pointer">Resources</span>
                </Link>
              </li>
              <li className="nav-item">
                <Link href="/" passHref>
                  <span className="nav-link pointer">Contact</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <ThemeSwitcher />
        <button type="button" className="navbar-toggler" data-bs-toggle="offcanvas" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
      </div>
    </header>
  );
}

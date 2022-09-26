import Updates from "@fragments/updates";
import Link from "next/link";
import { useEffect, useState } from "react";
import Logo from "../fragments/logo";

import "/node_modules/flag-icons/css/flag-icons.min.css";

export default function Header() {
  const [scroll, setScroll] = useState(false);
  const [showAlert, setShowAlert] = useState(true);
  useEffect(() => {
    const show = localStorage.getItem("show-alert");
    show !== "false" ? setShowAlert(true) : setShowAlert(false);

    window.addEventListener("scroll", () => {
      setScroll(window.scrollY > 600);
    });
  }, []);

  function dismiss(e) {
    e.preventDefault();
    localStorage.setItem("show-alert", "false");
    setShowAlert(false);
  }

  return (
    <>
      {showAlert ? <Updates show={setShowAlert} func={dismiss} /> : null}
      <header className={`header navbar navbar-expand-lg navbar-light position-absolute navbar-sticky ${showAlert ? "has-alert" : null} ${scroll ? "navbar-stuck" : ""} `}>
        <div className="container px-3">
          <Logo />
          <div id="navbarNav" className="offcanvas offcanvas-end">
            <div className="offcanvas-header border-bottom">
              <h5 className="offcanvas-title">Menu</h5>
              <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
            </div>
            <div className="offcanvas-body">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item dropdown dropdown-hover">
                  <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown-1" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    About
                  </a>
                  <ul className="dropdown-menu dropdown-menu-md" aria-labelledby="navbarDropdown-1">
                    <li>
                      <Link href="/board" passHref>
                        <a className="dropdown-item">Board</a>
                      </Link>
                    </li>
                    <li>
                      <Link href="/management" passHref>
                        <a className="dropdown-item">Management</a>
                      </Link>
                    </li>
                    <li>
                      <Link href="/advisory" passHref>
                        <a className="dropdown-item">Advisory</a>
                      </Link>
                    </li>
                    <li>
                      <Link href="/portfolio" passHref>
                        <a className="dropdown-item">Portfolio</a>
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="nav-item">
                  <Link href="/products" passHref>
                    <span className="nav-link pointer">Products</span>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link href="/services" passHref>
                    <span className="nav-link pointer">Services</span>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link href="/press" passHref>
                    <span className="nav-link pointer">Press</span>
                  </Link>
                </li>

                <li className="nav-item dropdown dropdown-hover">
                  <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown-2" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    Investor Relations
                  </a>
                  <ul className="dropdown-menu dropdown-menu-md" aria-labelledby="navbarDropdown-2">
                    <li>
                      <Link href="/committees" passHref>
                        <a className="dropdown-item">Committees</a>
                      </Link>
                    </li>
                    <li>
                      <Link href="/news" passHref>
                        <a className="dropdown-item">News</a>
                      </Link>
                    </li>
                    <li>
                      <Link href="/sedar" passHref>
                        <a className="dropdown-item">SEDAR® FILINGS</a>
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="nav-item">
                  <Link href="/faq" passHref>
                    <span className="nav-link pointer">FAQ</span>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link href="/contact" passHref>
                    <span className="nav-link pointer">Contact</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          {/* show region */}
          <div className="region border-end border-2" href="#" id="navbarDropdown-5" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            <i className="bx bx-globe lead"></i> <span className="fw-bold px-2">EN</span>
          </div>
          <div className="region mx-2" href="#" id="navbarDropdown-5" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            <span className="fi fi-eu"></span> <span className="fw-bold px-2">EU</span>
          </div>

          <button type="button" className="navbar-toggler" data-bs-toggle="offcanvas" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
        </div>
      </header>
    </>
  );
}

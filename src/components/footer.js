import Link from "next/link";
import Logo from "../fragments/logo";

export default function Footer({ darkMode }) {
  return (
    <footer className={`footer px-2 pt-5 pb-4 pb-lg-5 mt-2 mt-md-0 ${darkMode ? "dark-mode bg-dark" : ""}`}>
      <div className="container pt-lg-4">
        <div className="row pb-5">
          <div className="col-lg-4 col-md-6">
            <div className="text-dark">
              <Logo />
            </div>
            <p className="fs-sm pb-lg-3 mb-4">Fineqia International is a listed Canadian company with its operational centre in London, UK. Its stock is quoted on the Canadian Securities Exchange (CSE) in Toronto. Its activities include managing a growing portfolio of blockchain, fintech and cryptocurrency technology investments worldwide, which are part of an ambitious plan to build a unique business centered on digital asset management.</p>
            {/* <form className="needs-validation" noValidate>
              <label htmlFor="subscr-email" className="form-label">
                Subscribe to our newsletter
              </label>
              <div className="input-group">
                <input type="email" id="subscr-email" className="form-control rounded-start ps-5" placeholder="Your email" required />
                <i className="bx bx-envelope fs-lg text-muted position-absolute top-50 start-0 translate-middle-y ms-3 zindex-5"></i>
                <div className="invalid-tooltip position-absolute top-100 start-0">Please provide a valid email address.</div>
                <button type="submit" className="btn btn-primary">
                  Subscribe
                </button>
              </div>
            </form> */}
          </div>
          <div className="col-xl-6 col-lg-7 col-md-5 offset-xl-2 offset-md-1 pt-4 pt-md-1 pt-lg-0">
            <div id="footer-links" className="row">
              <div className="col-lg-4">
                <h6 className="mb-2">
                  <a href="#useful-links" className="d-block text-dark dropdown-toggle d-lg-none py-2" data-bs-toggle="collapse">
                    Useful Links
                  </a>
                </h6>
                <div id="useful-links" className="collapse d-lg-block" data-bs-parent="#footer-links">
                  {/* <ul className="nav flex-column pb-lg-1 mb-lg-3">
                    <li className="nav-item">
                      <a href="#" className="nav-link d-inline-block px-0 pt-1 pb-2">
                        Home
                      </a>
                    </li>
                    <li className="nav-item">
                      <a href="#" className="nav-link d-inline-block px-0 pt-1 pb-2">
                        Services
                      </a>
                    </li>
                    <li className="nav-item">
                      <a href="#" className="nav-link d-inline-block px-0 pt-1 pb-2">
                        Our Works
                      </a>
                    </li>
                    <li className="nav-item">
                      <a href="#" className="nav-link d-inline-block px-0 pt-1 pb-2">
                        About
                      </a>
                    </li>
                    <li className="nav-item">
                      <a href="#" className="nav-link d-inline-block px-0 pt-1 pb-2">
                        Blog
                      </a>
                    </li>
                  </ul> */}
                  {/* <ul className="nav flex-column mb-2 mb-lg-0">
                    <li className="nav-item">
                      <Link href="/cookies" passHref>
                        <a className="nav-link d-inline-block px-0 pt-1 pb-2">Cookies</a>
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link href="/privacy" passHref>
                        <a className="nav-link d-inline-block px-0 pt-1 pb-2">Privacy Policy</a>
                      </Link>
                    </li>
                  </ul> */}
                </div>
              </div>
              {/* <div className="col-xl-4 col-lg-3">
                <h6 className="mb-2">
                  <a href="#social-links" className="d-block text-dark dropdown-toggle d-lg-none py-2" data-bs-toggle="collapse">
                    Socials
                  </a>
                </h6>
                <div id="social-links" className="collapse d-lg-block" data-bs-parent="#footer-links">
                  <ul className="nav flex-column mb-2 mb-lg-0">
                    <li className="nav-item">
                      <a href="#" className="nav-link d-inline-block px-0 pt-1 pb-2">
                        Facebook
                      </a>
                    </li>
                    <li className="nav-item">
                      <a href="#" className="nav-link d-inline-block px-0 pt-1 pb-2">
                        LinkedIn
                      </a>
                    </li>
                    <li className="nav-item">
                      <a href="#" className="nav-link d-inline-block px-0 pt-1 pb-2">
                        Twitter
                      </a>
                    </li>
                    <li className="nav-item">
                      <a href="#" className="nav-link d-inline-block px-0 pt-1 pb-2">
                        Behance
                      </a>
                    </li>
                  </ul>
                </div>
              </div> */}
              {/* <div className="col-xl-4 col-lg-5 pt-2 pt-lg-0">
                <h6 className="mb-2">Contact Us</h6>
                <a href="mailto:contact@fineqia.com" className="fw-medium">
                  contact@fineqia.com
                </a>
              </div> */}
            </div>
          </div>
        </div>
        <p className="fs-xs text-center text-md-start pb-2 pb-lg-0 mb-0">
          &copy; All rights reserved. Made by
          <Link className="nav-link d-inline-block p-0" href="https://createx.studio/" target="_blank" rel="noopener">
            &nbsp; Fineqia
          </Link>
        </p>
        <div className="fs-xs text-center text-md-start pb-2 pb-lg-0 mb-2 mt-2">
          <Link href="/cookies" passHref>
            <a style={{ margin: "5px 5px 5px 0" }}>Cookies</a>
          </Link>
          <Link href="/privacy" passHref>
            <a style={{ margin: "5px" }}> Privacy Policy</a>
          </Link>
        </div>
      </div>
    </footer>
  );
}

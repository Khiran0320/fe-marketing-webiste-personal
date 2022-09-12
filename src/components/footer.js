import Link from "next/link";
import Logo from "../fragments/logo";

export default function Footer({ darkMode }) {
  return (
    <footer className={`footer px-2 pt-2 pb-5 pb-lg-2 mt-2 mt-md-0 ${darkMode ? "dark-mode bg-dark" : ""}`}>
      <div className="container pt-lg-4">
        <div className="row">
          <div className="col-lg-8 col-md-12">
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
        </div>
        <p className="fs-xs text-center text-md-start pb-2 pb-lg-0 mb-0">
          &copy; All rights reserved. Made by
          <Link className="nav-link d-inline-block p-0" href="https://website.fineqia.com" target="_blank" rel="noopener">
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

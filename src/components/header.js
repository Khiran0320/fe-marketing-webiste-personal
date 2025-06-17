
/* eslint-disable @next/next/no-img-element */
import Logo from "@fragments/logo";
import ThemeSwitcher from "@fragments/theme-switcher";
import Updates from "@fragments/updates";
import { consentAtom, flagAtom, investorAtom, regionAtom, uriAction } from "@utils/atom";
import { regionToURI } from "@utils/regionToURI";
import { useAtom } from "jotai";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import "/node_modules/flag-icons/css/flag-icons.min.css";
export default function Header() {
  const [products, setProducts] = useState([]);
  const [scroll, setScroll] = useState(false);
  const [flag, setFlag] = useAtom(flagAtom);
  const [region, setRegion] = useAtom(regionAtom);
  const [investor, setInvestor] = useAtom(investorAtom);
  const [uri, setUri] = useAtom(uriAction);
  const [showAlert, setShowAlert] = useState(false);
  const [show, setShow] = useAtom(consentAtom);
  const router = useRouter();
  const [showFeatures, setShowFeatures] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showETN, setShowETN] = useState(false);
  useEffect(() => {
    const loadProducts = async () => {
      const hasSubdomainProd = window.location.hostname === "www.fineqia.com";
      const response = await fetch(`${hasSubdomainProd ? `https://www.fineqia.com/api/` : process.env.NEXT_PUBLIC_API_URL}loader?needs=productsEtp`);
      const content = await response.json();
      let products = content.data.map((product) => {
        return {
          id: product.fields.productIdName,
          logo: product.fields.productLogo.fields.file.url,
          name: product.fields.productName,
          region: product.fields.productDomicile.filter((i) => i.fields).map((i) => i.fields.regionOrCountryName),
        };
      });
      setProducts(products);
    };
    loadProducts();
  }, [region]);
  useEffect(() => {
    setRegion(region);
    setUri(regionToURI(region));
    const handleScroll = () => {
      setScroll(window.scrollY > 450);
    };
    window.addEventListener("scroll", handleScroll);
    // Cleanup event listener
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [region, setFlag, setRegion, setUri]);
  function dismiss(e) {
    e.preventDefault();
    setShowAlert(false);
  }
  function showConsent(e) {
    e.preventDefault();
    setShow(true);
    document.body.classList.add("has-modal-open");
  }
  function checkConsent(path) {
    const shouldRedirectToContacts = (
      (investor === "Individual Investor" && ["United Kingdom",
        "Other Country",
        "United States",
        "Canada",
        "European Union",
        "Liechtenstein", "Sweden", "Spain", "Slovenia", "Slovakia", "Portugal", "Poland", "Greece", "Finland", "Estland"
      ].includes(region)) ||
      (investor === "Institutional Investor" && ["United Kingdom",
        "Other Country",
        "United States",
        "Canada",
        "European Union",
        "Liechtenstein", "Sweden", "Spain", "Slovenia", "Slovakia", "Portugal", "Poland", "Greece", "Finland", "Estland"].includes(region)) ||
      (investor === "Other" && ["United Kingdom",
        "Other Country",
        "United States",
        "Canada",
        "European Union",
        "Liechtenstein", "Sweden", "Spain", "Slovenia", "Slovakia", "Portugal", "Poland", "Greece", "Finland", "Estland"].includes(region))
    );
    if (shouldRedirectToContacts) {
      router.push(`/${uri}/consent-contacts`);
    } else {
      if (path === "") {
        router.push(`/${uri}/products`);
      } else {
        router.push(`/${uri}/products/${path}`);
      }
    }
  }

  return (
    <>
      {showAlert && <Updates show={setShowAlert} func={dismiss} />}
      <header className={`header navbar navbar-expand-lg navbar-light navbar-sticky ${showAlert ? "has-alert" : ""} ${scroll ? "navbar-stuck" : "navbar-stuck"}`}>
        <div className="container">
          <Logo link={true} region={region} />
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
                  <ul className="dropdown-menu dropdown-menu-md" style={{ boxShadow: "0 0 3px 0px #b4b7c9" }} aria-labelledby="navbarDropdown-1">
                    <li>
                      <Link href={`/${uri}/board`} passHref>
                        <a className="dropdown-item">Board</a>
                      </Link>
                    </li>
                    <li>
                      <Link href={`/${uri}/management`} passHref>
                        <a className="dropdown-item">Management</a>
                      </Link>
                    </li>
                    <li>
                      <Link href={`/${uri}/advisory`} passHref>
                        <a className="dropdown-item">Advisory</a>
                      </Link>
                    </li>
                    <li>
                      <Link href={`/${uri}/sedar`} passHref>
                        <a className="dropdown-item">SEDAR® Filings</a>
                      </Link>
                    </li>
                  </ul>
                </li>
                {/* Products Dropdown */}
                <li className="nav-item dropdown " onMouseEnter={() => setShowDropdown(true)}>
                  <span
                    className="nav-link dropdown-toggle"
                    role="button"
                    onClick={() => setShowDropdown(!showDropdown)}
                    aria-expanded={showDropdown}
                  >
                    Products
                  </span>
                  {showDropdown && (
                    <ul
                      className="dropdown-menu show   dropdown-menu-md"
                      style={{ boxShadow: "0 0 3px 0px #b4b7c9" }}
                    >
                      {/* ETN Nested Dropdown (always visible when parent is open) */}
                      <li className="nav-item dropdown dropdown-hover ">
                        <span
                          onClick={() => checkConsent("")}
                          className="mg-2  m_nav nav-link dropdown-toggle marginEtn"
                          role="button"
                          data-bs-toggle="dropdown"
                          aria-expanded="false"
                        >
                         Exchange Traded Products
                        </span>
                        <ul
                          className="dropdown-menu show dropdown-menu-md"
                        style={{ boxShadow: "0 0 3px 0px #b4b7c9" }}
                        >
                          <div
                            className="test-item">
                            {products &&
                              products.map((product, index) => (
                                <li
                                  key={index}
                                  className="pointer"
                                  onClick={() => checkConsent("ADA ETN")}
                                >
                                  <div className="dropdown-item " style={{ paddingLeft: "0px", border: "0px" }}>
                                    <img
                                      className="submenu-logo"
                                      src={`https:${product.logo}`}
                                      alt=""
                                    />{" "}
                                    {product.name}
                                  </div>
                                </li>
                              ))}
                          </div>
                          <hr></hr>
                          <div
                            className="test-item">
                            {products &&
                              products.map((product, index) => (
                                <li
                                  key={index}
                                  className="pointer"
                                  onClick={() => checkConsent('YBTC-ETP')}
                                >
                                  <div className="dropdown-item " style={{ paddingLeft: "0px", border: "0px" }}>
                                    <img
                                      className="submenu-logo"
                                      src={`/assets/direct/btn.png`}
                                      alt=""
                                    />{" "}
                                    Fineqia Bitcoin Yield ETP
                                  </div>
                                </li>
                              ))}
                          </div>
                        </ul>
                      </li>
                      <li>
                        <Link href={`/${uri}/research`} passHref legacyBehavior>
                          <a className="dropdown-item">Research</a>
                        </Link>
                      </li>
                    </ul>
                  )}
                </li>
                {/* Portfolio Dropdown */}
                <li className="nav-item dropdown dropdown-hover">
                  <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown-3" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    Portfolio
                  </a>
                  <ul className="dropdown-menu dropdown-menu-md" style={{ boxShadow: "0 0 3px 0px #b4b7c9" }} aria-labelledby="navbarDropdown-3">
                    <li>
                      <Link href={`/${uri}/investments-direct`} passHref>
                        <a className="dropdown-item">Direct Investments</a>
                      </Link>
                    </li>
                    <li>
                      <Link href={`/${uri}/investments-indirect`} passHref>
                        <a className="dropdown-item">Indirect Investments</a>
                      </Link>
                    </li>
                  </ul>
                </li>
                {/* Media Dropdown */}
                <li className="nav-item dropdown dropdown-hover">
                  <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown-4" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    Media
                  </a>
                  <ul className="dropdown-menu dropdown-menu-md" style={{ boxShadow: "0 0 3px 0px #b4b7c9" }} aria-labelledby="navbarDropdown-4">
                    <li>
                      <Link href={`/press-releases`} passHref>
                        <a className="dropdown-item">Press Releases</a>
                      </Link>
                    </li>
                    <li>
                      <Link href={`/${uri}/document`} passHref>
                        <a className="dropdown-item">Documents</a>
                      </Link>
                    </li>
                    {/* Features Nested Dropdown */}
                    <li className="nav-item dropdown dropdown-hover padding-left">
                      <span
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setShowFeatures(!showFeatures);
                        }}
                        className="move dropdown-toggle nav-link pointer"
                        role="button"
                        aria-expanded={showFeatures}
                      >
                        Features
                      </span>
                      <ul
                        className={`move dropdown-menu dropdown-menu-md ${showFeatures ? "show" : ""}`}
                        aria-labelledby="navbarDropdown-41"
                        style={{ boxShadow: "0 0 3px 0px #b4b7c9" }}
                      >
                        <li>
                          <Link href={`/${uri}/articles`} passHref>
                            <a className="dropdown-item">Articles</a>
                          </Link>
                        </li>
                        <li>
                          <Link href={`/${uri}/videos`} passHref>
                            <a className="dropdown-item">Videos</a>
                          </Link>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </li>
                {/* Contact */}
                <li className="nav-item">
                  <Link href={`/${uri}/contact`} passHref>
                    <span className="nav-link pointer">Contact</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          {/* Country Picker */}
          <div className="d-flex flex-row me-3 country-picker" style={{zIndex: 1000}}>
            <div className="region top-7 border-end border-2 d-xl-block">
              <span className="bx bx-globe lead"></span> <span className="fw-bold px-2">EN</span>
            </div>
            <div className="region mx-2 pointer d-xl-block" onClick={showConsent}>
              {region.toLowerCase() === "united states" && <span className="fi fi-us"></span>}
              {region.toLowerCase() === "united kingdom" && <span className="fi fi-gb"></span>}
              {region.toLowerCase() === "other country" && <span className="fi fi-un"></span>}
              {flag !== "uk" && flag !== "us" && flag !== "re" && flag !== "xx" && <span className={`fi top-7 fi-${flag}`}></span>}
              <span className="fw-bold px-2 hide_small">{region}</span>
            </div>
          </div>
          {/* Mobile Toggle */}
          <button type="button" className="navbar-toggler" data-bs-toggle="offcanvas" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <ThemeSwitcher />
        </div>
      </header>
    </>
  );
}
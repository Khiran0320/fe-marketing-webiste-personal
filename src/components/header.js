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
  const [isMediaOpen, setisMediaOpen] = useState(false);
  const [isFeaturesOpen, setIsFeaturesOpen] = useState(false);
  const router = useRouter();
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

    window.addEventListener("scroll", () => {
      setScroll(window.scrollY > 450);
    });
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
    if (path === "") {
      router.push(`/${uri}/products`);
    } else {
      router.push(`/${uri}/products/${path}`);
    }
  }

  function route(path) {
    router.push(`/${path}`);
  }

  return (
    <>
      {showAlert ? <Updates show={setShowAlert} func={dismiss} /> : null}
      <header className={`header navbar navbar-expand-lg navbar-light  navbar-sticky ${showAlert ? "has-alert" : ""} ${scroll ? "navbar-stuck " : "navbar-stuck"}`}>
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
                    {/* <li>
                      <Link href={`/${uri}/`} passHref>
                        <a className="dropdown-item">Commitee</a>
                      </Link>
                    </li> */}
                    <li>
                      <Link href={`/${uri}/sedar`} passHref>
                        <a className="dropdown-item">SEDAR® Filings</a>
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="nav-item dropdown dropdown-hover">
                  <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown-2" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    Products
                  </a>
                  <ul className="dropdown-menu dropdown-menu-md" style={{ boxShadow: "0 0 3px 0px #b4b7c9" }} aria-labelledby="navbarDropdown-11">
                  <li className="nav-item dropdown dropdown-hover">
                      <>
                        <span onClick={() => checkConsent("")} className="nav-link dropdown-toggle" href="#" id="navbarDropdown-11" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                          ETN
                        </span>
                        <ul className="dropdown-menu dropdown-menu-md" style={{ boxShadow: "0 0 3px 0px #b4b7c9" }} aria-labelledby="navbarDropdown-11">
                          <div className="test-item">
                            {products &&
                              products.map((product, index) => {
                                return (
                                  <li key={index} className="pointer" onClick={() => checkConsent(product.id)}>
                                    <span className="dropdown-item">
                                      <img className="submenu-logo" src={`https:${product.logo}`} alt="" /> {product.name}
                                    </span>
                                  </li>
                                );
                              })}
                          </div>
                          {/* <Link href={`/${uri}/documents`} passHref legacyBehavior>
                            <a>
                              <div className="documents-link mt-3">Documents</div>
                            </a>
                          </Link> */}
                        </ul>
                      </>
                    </li>
                   
                   
                   
                   
                   
                    {/* <li className="nav-item dropdown dropdown-hover">
                      <>
                        <span onClick={() => checkConsent("")} className="nav-link dropdown-toggle" href="#" id="navbarDropdown-11" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                          ETN
                        </span>
                        <ul className="dropdown-menu dropdown-menu-md" style={{ boxShadow: "0 0 3px 0px #b4b7c9" }} aria-labelledby="navbarDropdown-11">
                          <div className="test-item">
                            {products &&
                              products.map((product, index) => {
                                return (
                                  <li key={index} className="pointer" onClick={() => checkConsent(product.id)}>
                                    <span className="dropdown-item">
                                      <img className="submenu-logo" src={`https:${product.logo}`} alt="" /> {product.name}
                                    </span>
                                  </li>
                                );
                              })}
                          </div>
                          <Link href={`/${uri}/documents`} passHref>
                            <a>
                              <div className="documents-link mt-3">Documents</div>
                            </a>
                          </Link>
                        </ul>
                      </>
                    </li> */}
                    {/* <li>
                      <Link href={`/${uri}/`} passHref>
                        <a className="dropdown-item">Glass Ventures</a>
                      </Link>
                    </li> */}
                    {/* <li>
                      <Link href={`/${uri}/`} passHref>
                        <a className="dropdown-item">NVR</a>
                      </Link>
                    </li> */}
                    <li>
                      <Link href={`/${uri}/research`} passHref>
                        <a className="dropdown-item">Research</a>
                      </Link>


                      {/* <Link href={`/${uri}/amc`} passHref legacyBehavior>
                        <a className="dropdown-item">AMC</a>
                      </Link> */}

                    </li>
                    {/* <li>
                      <Link href={`/${uri}/`} passHref>
                        <a className="dropdown-item">Price Index</a>
                      </Link>
                    </li> */}
                  </ul>
                </li>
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
                <li className="nav-item dropdown_hide dropdown dropdown-hover">
                  <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown-4" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    Media
                  </a>
                  <ul className="dropdown-menu dropdown-menu-md" style={{ boxShadow: "0 0 3px 0px #b4b7c9" }} aria-labelledby="navbarDropdown-4">
                    <li>
                      <Link href={`/press-releases`} passHref>
                        <a className="dropdown-item">Press Releases</a>
                      </Link>
                    </li>
                    <li className="nav-item dropdown dropdown-hover">
                      <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown-41" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                        Features
                      </a>
                      <ul className="dropdown-menu dropdown-menu-md" style={{ boxShadow: "0 0 3px 0px #b4b7c9" }} aria-labelledby="navbarDropdown-41">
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



                    {/* <li>
                      <Link href={`/${uri}/`} passHref>
                        <a className="dropdown-item">Blog</a>
                      </Link>
                    </li> */}
                    {/* <li>
                      <Link href={`/${uri}/`} passHref>
                        <a className="dropdown-item">Events</a>
                      </Link>
                    </li> */}
                  </ul>
                </li>
                <li className="nav-item dropdown_show dropdown dropdown-hover">
                  <a onClick={(e) => {
                    e.preventDefault();
                    setisMediaOpen(!isMediaOpen);
                  }}
                    aria-expanded={isMediaOpen} className="nav-link dropdown-toggle" href="#" id="navbarDropdown-4" role="button" data-bs-toggle="dropdown" >
                    Media
                  </a>
                  <ul className={`${isMediaOpen ? '' : 'dropdown-menu dropdown-menu-md'} dropdown_custom`} aria-labelledby="navbarDropdown-4">
                    <li>
                      <Link href={`/press-releases`} passHref>
                        <a className="dropdown-item">Press Releases</a>
                      </Link>
                    </li>
                    <li className="nav-item dropdown dropdown-hover ">
                      <a
                        className="move dropdown-toggle nav-link"
                        href="#"
                        id="navbarDropdown-41"
                        role="button"
                        onClick={(e) => {
                          e.preventDefault();
                          setIsFeaturesOpen(!isFeaturesOpen);
                        }}
                        aria-expanded={isFeaturesOpen}
                      >
                        Features
                      </a>
                      <ul
                        className={` move dropdown-menu dropdown-menu-md  ${isFeaturesOpen ? 'show' : ''}`}
                        aria-labelledby="navbarDropdown-41"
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
                {/* <li className="nav-item dropdown dropdown-hover">
                  <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown-5" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    FAQs
                  </a>
                  <ul className="dropdown-menu dropdown-menu-md" style={{ boxShadow: "0 0 3px 0px #b4b7c9" }} aria-labelledby="navbarDropdown-5">
                    {/* <li>
                      <Link href={`/${uri}/`} passHref>
                        <a className="dropdown-item">Company</a>
                      </Link>
                    </li> */}
                {/* <li>
                      <Link href={`/${uri}/`} passHref>
                        <a className="dropdown-item">ETNs</a>
                      </Link>
                    </li> */}
                {/* <li>
                      <Link href={`/${uri}/glossary`} passHref>
                        <a className="dropdown-item">ABC Glossary</a>
                      </Link>
                    </li>
                    <li>
                      <Link href={`/${uri}/faq`} passHref>
                        <a className="dropdown-item">FAQ</a>
                      </Link>
                    </li>
                  </ul>
                </li>  */}
                <li className="nav-item">
                  <Link href={`/${uri}/contact`} passHref>
                    <span className="nav-link pointer">Contact</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="d-flex flex-row me-3 country-picker">
            <div className="region border-end border-2 d-xl-block">
              <span className="bx bx-globe lead"></span> <span className="fw-bold px-2">EN</span>
            </div>
            <div className="region mx-2 pointer d-xl-block" onClick={showConsent}>
              {region.toLowerCase() === "united states" ? <span className={`fi fi-us`}></span> : null}
              {region.toLowerCase() === "united kingdom" ? <span className={`fi fi-gb`}></span> : null}
              {region.toLowerCase() === "Other Country" ? <span className={`fi fi-un`}></span> : null}
              {flag !== "uk" && flag !== "us" && flag !== "re" && flag !== "xx" ? <span className={`fi fi-${flag}`}></span> : null} <span className="fw-bold px-2">{region}</span>
            </div>
          </div>

          <button type="button" className="navbar-toggler" data-bs-toggle="offcanvas" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>

          <ThemeSwitcher />
        </div>
      </header>
    </>
  );
}

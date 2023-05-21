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
  const [showAlert, setShowAlert] = useState(true);
  const [show, setShow] = useAtom(consentAtom);
  const router = useRouter();
  useEffect(() => {
    const loadProducts = async () => {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}loader?needs=productsEtp`);
      const content = await response.json();

      let products = content.data.map((product) => {
        return {
          id: product.fields.productIdName,
          logo: product.fields.productLogo.fields.file.url,
          name: product.fields.productName,
          region: product.fields.productDomicile.filter((i) => i.fields).map((i) => i.fields.regionOrCountryName),
        };
      });

      // hides products menu if region doesnt exists
      // products = products.filter((product) => product.region.includes(region));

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
      <header className={`header navbar navbar-expand-lg navbar-light position-absolute navbar-sticky ${showAlert ? "has-alert" : ""} ${scroll ? "navbar-stuck" : ""}`}>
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
                      <Link href={`/${uri}/portfolio`} passHref>
                        <a className="dropdown-item">Portfolio</a>
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="nav-item dropdown dropdown-hover">
                  <>
                    <span onClick={() => checkConsent("")} className="nav-link dropdown-toggle" href="#" id="navbarDropdown-11" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                      Products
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
                </li>
                <li className="nav-item dropdown dropdown-hover">
                  <span className="nav-link dropdown-toggle" onClick={() => route(`/${uri}/services`)} id="navbarDropdown-22" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    Services
                  </span>
                  <ul className="dropdown-menu dropdown-menu-md" style={{ boxShadow: "0 0 3px 0px #b4b7c9" }} aria-labelledby="navbarDropdown-22">
                    <li>
                      <Link href={`/${uri}/research`} passHref>
                        <a className="dropdown-item">Research</a>
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="nav-item dropdown dropdown-hover">
                  <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown-21" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    Press
                  </a>
                  <ul className="dropdown-menu dropdown-menu-md" style={{ boxShadow: "0 0 3px 0px #b4b7c9" }} aria-labelledby="navbarDropdown-21">
                    <li>
                      <Link href={`/${uri}/press`} passHref>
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

                <li className="nav-item dropdown dropdown-hover">
                  <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown-2" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    Investor Relations
                  </a>
                  <ul className="dropdown-menu dropdown-menu-md" style={{ boxShadow: "0 0 3px 0px #b4b7c9" }} aria-labelledby="navbarDropdown-2">
                    <li>
                      <Link href={`/${uri}/committees`} passHref>
                        <a className="dropdown-item">Committees</a>
                      </Link>
                    </li>
                    <li>
                      <Link href={`/${uri}/news`} passHref>
                        <a className="dropdown-item">News</a>
                      </Link>
                    </li>
                    <li>
                      <Link href={`/${uri}/sedar`} passHref>
                        <a className="dropdown-item">SEDAR® FILINGS</a>
                      </Link>
                    </li>
                  </ul>
                </li>

                <li className="nav-item">
                  <Link href={`/${uri}/faq`} passHref>
                    <span className="nav-link pointer">FAQ</span>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link href={`/${uri}/contact`} passHref>
                    <span className="nav-link pointer">Contact</span>
                  </Link>
                </li>

                <hr style={{ margin: "10px 0" }} />
                {/* <li className="nav-item">
                  <div className="region d-block d-xl-none">
                    <span className="bx bx-globe globe-mobile lead"></span> <span className="fw-bold px-2">EN</span>
                  </div>
                  <hr style={{ margin: "10px 0" }} />
                  <div className="region mx-2 pointer d-block d-xl-none" onClick={showConsent}>
                    {flag !== "xx" ? <span className={`fi fi-${flag}`}></span> : null} <span className="fw-bold px-2">{region}</span>
                  </div>
                </li>
                <hr style={{ margin: "10px 0" }} /> */}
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

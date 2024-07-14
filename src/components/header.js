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
import "flag-icons/css/flag-icons.min.css";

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
      const hasSubdomainProd = window.location.hostname === "www.fineqia.com";
      const response = await fetch(`${hasSubdomainProd ? `https://www.fineqia.com/api/` : process.env.NEXT_PUBLIC_API_URL}loader?needs=productsEtp`);
      const content = await response.json();
      const products = content.data.map((product) => ({
        id: product.fields.productIdName,
        logo: product.fields.productLogo.fields.file.url,
        name: product.fields.productName,
        region: product.fields.productDomicile.filter((i) => i.fields).map((i) => i.fields.regionOrCountryName),
      }));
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
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [region, setFlag, setRegion, setUri]);

  const dismiss = (e) => {
    e.preventDefault();
    setShowAlert(false);
  };

  const showConsent = (e) => {
    e.preventDefault();
    setShow(true);
    document.body.classList.add("has-modal-open");
  };

  const checkConsent = (path) => {
    if (path === "") {
      router.push(`/${uri}/products`);
    } else {
      router.push(`/${uri}/products/${path}`);
    }
  };

  const route = (path) => {
    router.push(`/${path}`);
  };

  return (
    <>
      {showAlert && <Updates show={setShowAlert} func={dismiss} />}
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
                  <Link className="nav-link dropdown-toggle" href="#" id="navbarDropdown-1" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    About
                  </Link>
                  <ul className="dropdown-menu dropdown-menu-md" style={{ boxShadow: "0 0 3px 0px #b4b7c9" }} aria-labelledby="navbarDropdown-1">
                    <li>
                      <Link href={`/${uri}/board`} passHref className="dropdown-item">
                        Board
                      </Link>
                    </li>
                    <li>
                      <Link href={`/${uri}/management`} passHref className="dropdown-item">
                        Management
                      </Link>
                    </li>
                    <li>
                      <Link href={`/${uri}/advisory`} passHref className="dropdown-item">
                        Advisory
                      </Link>
                    </li>
                    <li>
                      <Link href={`/${uri}/`} passHref className="dropdown-item">
                        Commitee
                      </Link>
                    </li>
                    <li>
                      <Link href={`/${uri}/sedar`} passHref className="dropdown-item">
                        SEDAR® Filings
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="nav-item dropdown dropdown-hover">
                  <Link className="nav-link dropdown-toggle" href="#" id="navbarDropdown-2" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    Products
                  </Link>
                  <ul className="dropdown-menu dropdown-menu-md" style={{ boxShadow: "0 0 3px 0px #b4b7c9" }} aria-labelledby="navbarDropdown-11">
                    <li className="nav-item dropdown dropdown-hover">
                      <>
                        <span onClick={() => checkConsent("")} className="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                          ETN
                        </span>
                        <ul className="dropdown-menu dropdown-menu-md" style={{ boxShadow: "0 0 3px 0px #b4b7c9" }}>
                          <div className="test-item">
                            {products &&
                              products.map((product, index) => (
                                <li key={index} className="pointer" onClick={() => checkConsent(product.id)}>
                                  <span className="dropdown-item">
                                    <img className="submenu-logo" src={`https:${product.logo}`} alt="" /> {product.name}
                                  </span>
                                </li>
                              ))}
                          </div>
                          <Link href={`/${uri}/documents`} passHref className="documents-link mt-3">

                            Documents

                          </Link>
                        </ul>
                      </>
                    </li>
                    <li>
                      <Link href={`/${uri}/`} passHref className="dropdown-item">
                        Glass Ventures
                      </Link>
                    </li>
                    <li>
                      <Link href={`/${uri}/`} passHref className="dropdown-item">
                        NVR
                      </Link>
                    </li>
                    <li>
                      <Link href={`/${uri}/research`} passHref className="dropdown-item">
                        Research
                      </Link>
                    </li>
                    <li>
                      <Link href={`/${uri}/`} passHref className="dropdown-item">
                        Price Index
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="nav-item dropdown dropdown-hover">
                  <Link className="nav-link dropdown-toggle" href="#" id="navbarDropdown-3" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    Portfolio
                  </Link>
                  <ul className="dropdown-menu dropdown-menu-md" style={{ boxShadow: "0 0 3px 0px #b4b7c9" }} aria-labelledby="navbarDropdown-3">
                    <li>
                      <Link href={`/${uri}/investments-direct`} passHref className="dropdown-item">
                        Direct Investments
                      </Link>
                    </li>
                    <li>
                      <Link href={`/${uri}/investments-indirect`} passHref className="dropdown-item">
                        Indirect Investments
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="nav-item dropdown dropdown-hover">
                  <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown-4" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    Media
                  </a>
                  <ul className="dropdown-menu dropdown-menu-md" style={{ boxShadow: "0 0 3px 0px #b4b7c9" }} aria-labelledby="navbarDropdown-4">
                    <li>
                      <Link href={`/press-releases`} passHref className="dropdown-item">
                        Press Releases
                      </Link>
                    </li>
                    <li className="nav-item dropdown dropdown-hover">
                      <Link className="nav-link dropdown-toggle" href="#" id="navbarDropdown-41" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                        Features
                      </Link>
                      <ul className="dropdown-menu dropdown-menu-md" style={{ boxShadow: "0 0 3px 0px #b4b7c9" }} aria-labelledby="navbarDropdown-41">
                        <li>
                          <Link href={`/features`} passHref className="dropdown-item">
                            Features
                          </Link>
                        </li>
                        <li>
                          <Link href={`/media`} passHref className="dropdown-item">
                            In the Media
                          </Link>
                        </li>
                        <li>
                          <Link href={`/media`} passHref className="dropdown-item">
                            Thought Leadership
                          </Link>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </li>
                <li className="nav-item dropdown dropdown-hover">
                  <Link className="nav-link dropdown-toggle" href="#" id="navbarDropdown-5" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    Contact
                  </Link>
                  <ul className="dropdown-menu dropdown-menu-md" style={{ boxShadow: "0 0 3px 0px #b4b7c9" }} aria-labelledby="navbarDropdown-5">
                    <li>
                      <Link href={`/${uri}/contact-us`} className="dropdown-item" passHref >
                        Contact Us
                      </Link>
                    </li>
                    <li>
                      <Link href={`/${uri}/newsletter`} passHref className="dropdown-item">
                        Newsletter
                      </Link>
                    </li>
                    <li>
                      <Link href={`/${uri}/`} passHref className="dropdown-item">
                        Updates
                      </Link>
                    </li>
                  </ul>
                </li>
              </ul>
              <div className="ms-lg-3 d-flex flex-wrap">
                <ThemeSwitcher className="d-flex align-items-center me-3" />
                <div className="dropdown">
                  <button className="btn btn-primary dropdown-toggle" type="button" id="dropdownFlagButton" data-bs-toggle="dropdown" aria-expanded="false">
                    <span className={`fi fi-${flag?.toLowerCase()} fis`} />
                  </button>
                  <ul className="dropdown-menu" aria-labelledby="dropdownFlagButton">
                    <li className="dropdown-item pointer">
                      <span className="fi fi-gb fis" onClick={() => setFlag("GB")} /> GB
                    </li>
                    <li className="dropdown-item pointer">
                      <span className="fi fi-ca fis" onClick={() => setFlag("CA")} /> CA
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <button className="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
        </div>
      </header>
    </>
  );
}

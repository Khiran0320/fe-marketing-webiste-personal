/* eslint-disable @next/next/no-img-element */
import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { fetchContent } from "@lib/contenful";
import { getRegions } from "@utils/regions";
import { useAtom } from "jotai";
import Head from "next/head";
import Link from "next/link";
import useSWR from "swr";
const md = require("markdown-it")({
  html: true,
});

import { consentAtom, consentExtraAtom, excludeRegion, regionAtom, uriAction } from "@utils/atom";

// charts
import { CategoryScale, Chart as ChartJS, Legend, LinearScale, LineElement, PointElement, Title, Tooltip } from "chart.js";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);
import { useRef } from 'react';
export default function Product({ product, documentation, socialContent }) {
  const [graph, setGraph] = useState(null);
  const [region, setRegion] = useAtom(regionAtom);
  const [show, setShow] = useAtom(consentAtom);
  const [extra, setExtra] = useAtom(consentExtraAtom);
  const [excluded, setExcluded] = useAtom(excludeRegion);
  const [uri, setUri] = useAtom(uriAction);
  const router = useRouter();
  const [currentSection, setCurrentSection] = useState('Overview'); // State to track current section
  const [showTopBar, setShowTopBar] = useState(false);


  const scrollToElement = (element) => {
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.scrollY;
      const centerOffset = (window.innerHeight - element.offsetHeight) / 2;
      window.scrollTo({
        top: offsetTop - centerOffset,
      });
    }
  };

  const sectionRefs = {
    Overview: useRef(null),
    Description: useRef(null),
    MarketPerformance: useRef(null),
    ProductFeatures: useRef(null),
    ProductDetails: useRef(null),
    ProductRisks: useRef(null)
  };


  const handleScroll = (section, sectionLabel) => {
    const element = sectionRefs[section]?.current;
    scrollToElement(element);
    setCurrentSection(sectionLabel);
  };
  useEffect(() => {
    const handleScrollPosition = () => {
      const scrollY = window.scrollY;
      let activeSection = currentSection;

      for (const [section, ref] of Object.entries(sectionRefs)) {
        if (ref.current) {
          const sectionTop = ref.current.offsetTop - window.innerHeight / 2;
          const sectionBottom = sectionTop + ref.current.offsetHeight;

          if (scrollY >= sectionTop && scrollY < sectionBottom) {
            activeSection = section;
            break;
          }
        }
      }

      if (activeSection !== currentSection) {
        setCurrentSection(activeSection);
      }

      setShowTopBar(scrollY > 5); // Show or hide top bar based on scroll
    };

    window.addEventListener('scroll', handleScrollPosition);
    return () => window.removeEventListener('scroll', handleScrollPosition);
  }, [currentSection]);
  const fetcher = async (url) => {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
      return await res.json();
    } catch (err) {
      console.error("Fetcher error:", err);
      throw err;
    }
  };


  useEffect(() => {
    const exitingFunction = () => setShow(false);
    router.events.on("routeChangeComplete", exitingFunction);

    let decline = "";
    const consentAgreed = sessionStorage.getItem("consentAgreed");
    const investorType = sessionStorage.getItem("consentInvestor");
    const correctRegion = product.productDomicile.filter((p) => p.fields).find((p) => p.fields.regionOrCountryName === region);
    const correctInvestorType = product.productUsers.find((p) => p.fields.userType === investorType);

    const loadContent = async () => {
      const contentItems = await fetch(`${process.env.NEXT_PUBLIC_API_URL}loader?needs=productsConsent`);
      const content = await contentItems.json();
      decline = content.data[0].fields.consentProductDecline;
      localStorage.setItem("consent-legal", content.data[0].fields.productsLegalNotice);
      if (consentAgreed === null && region !== null && correctRegion) {
        setShow(true);
        document.body.classList.add("has-modal-open");
      } else if (consentAgreed !== null && region !== null && !correctRegion) {
        console.log("agreed region not valid", region, decline);
        setShow(true);
        setExcluded(region);
        setExtra(decline);
        document.body.classList.add("has-modal-open");
      } else if (consentAgreed === null && region !== null && !correctRegion) {
        setShow(true);
        setExcluded(region);
        setExtra(decline);
        document.body.classList.add("has-modal-open");
      } else if (consentAgreed === null && investorType !== null && !correctInvestorType) {
        setShow(true);
        setExcluded(investorType);
        setExtra(decline);
        document.body.classList.add("has-modal-open");
      } else if (consentAgreed === null && region !== null && !correctRegion && investorType !== null && !correctInvestorType) {
        setShow(true);
        setExcluded(investorType);
        setExtra(decline);
        document.body.classList.add("has-modal-open");
      } else {
        setExcluded(null);
        setExtra(null);
      }
    };
    loadContent();

    // build graph
    const loadPerformance = async () => {
      const performace = await fetch("/api/providers/ftse/performance");
      const data = await performace.json();
      const crypto = {
        label: "Crypto.com Cardano USD",
        data: data["crypto.com"],
      };
      const ftse = {
        label: "FTSE Cardano Index USD",
        data: data["ftse"].map((item) => {
          return {
            data: JSON.parse(item["EtpIntegrationsData"]),
            timestamp: item["RecordDateTime"],
          };
        }),
      };

      let graphLabels = ftse.data.map((item) => {
        const timestamp = item.timestamp;
        const date = new Date(timestamp * 1000);
        const day = date.getDate();
        const month = date.toLocaleString("en-us", { month: "short" });
        const hour = date.getHours().toString().padStart(2, "0"); // Ensure two digits
        const minute = date.getMinutes().toString().padStart(2, "0"); // Ensure two digits
        return `${day} ${month} ${hour}:${minute}`;
      });

      graphLabels = graphLabels.reverse();
      graphLabels = graphLabels.map((item, index) => {
        if (index === 0) {
          return `${item.split(" ")[0]} ${item.split(" ")[1]}`;
        } else {
          return item.split(" ").slice(2).join(" ");
        }
      });

      let graphDatasets = [
        {
          label: crypto.label,
          fill: false,
          lineTension: 0.5,
          backgroundColor: "rgba(161, 190, 191,1)",
          borderColor: "rgba(161, 190, 191,1)",
          borderCapStyle: "butt",
          borderDash: [],
          borderDashOffset: 0.0,
          borderJoinStyle: "miter",
          pointBorderColor: "gba(161, 190, 191,1)",
          pointBackgroundColor: "#fff",
          pointBorderWidth: 1,
          pointHoverRadius: 5,
          pointHoverBackgroundColor: "gba(161, 190, 191,1)",
          pointHoverBorderColor: "rgba(220,220,220,1)",
          pointHoverBorderWidth: 2,
          pointRadius: 1,
          pointHitRadius: 10,
          data: crypto.data.map((i) => i[1]),
        },
        {
          label: ftse.label,
          fill: false,
          lineTension: 0.5,
          backgroundColor: "rgba(0,0,0)",
          borderColor: "rgba(0,0,0)",
          borderCapStyle: "butt",
          borderDash: [],
          borderDashOffset: 0.0,
          borderJoinStyle: "miter",
          pointBorderColor: "gba(0,0,0)",
          pointBackgroundColor: "#000",
          pointBorderWidth: 1,
          pointHoverRadius: 5,
          pointHoverBackgroundColor: "gba(0,0,0)",
          pointHoverBorderColor: "rgba(220,220,220,1)",
          pointHoverBorderWidth: 2,
          pointRadius: 1,
          pointHitRadius: 10,
          data: ftse.data.map((i) => i.data["Settlement Price"]),
        },
      ];

      setGraph({
        labels: graphLabels,
        datasets: graphDatasets,
      });
    };
    loadPerformance();
  }, [product.productDomicile, product.productUsers, region, router.events, setExcluded, setExtra, setRegion, setShow]);

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
    },
  };

  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 5,
  });

  function nth(n) {
    return ["st", "nd", "rd"][((((n + 90) % 100) - 10) % 10) - 1] || "th";
  }

  // const { data, error } = useSWR("/api/db", fetcher);
  // console.log(error)
  // const entries = data && data.filter((a) => a["EtpIdName"] === product.productIdName.toLowerCase()).sort((a, b) => b["RecordDateTime"] - a["RecordDateTime"]);
  // if (error) return "An error has occurred.";
  if (region) {
    // const entryDate = new Date(entries[0]["RecordDateTime"] * 1000);
    const getContent = (type) => [socialContent].find((item) => item.type === type);
    return (
      <>
        <Head>
          <title>Fineqia - Products - {product.productName}</title>
        </Head>
        <Layout darkModeFooter={true} socials={getContent("socialMedia")}>
          <div className="p-2" style={{ background: "#f99172", color: "black", fontSize: "0.8em", fontWeight: "bold" }}>
            <div className="container text-justify">{product.productsWarning}</div>
          </div>
          <div className={`container topBar top ${showTopBar ? 'visible' : ''}`}>
            {showTopBar ? <>
              <span className="cool-heading">YADA | YIELD | INDEXES</span>
            </> :
              <Breadcrumb />
            }

            <div className="dropdown my-1">
              <button
                className="btn btn-primary dropdown-toggle"
                type="button"
                id="dropdownMenuButton"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                {currentSection}
              </button>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton">
                <li>
                  <button
                    className="dropdown-item"
                    onClick={() => handleScroll('Overview', 'Overview')}
                  >
                    Overview
                  </button>
                </li>
                <li>
                  <button
                    className="dropdown-item"
                    onClick={() => handleScroll('Description', 'Description')}
                  >
                    Description
                  </button>
                </li>
                <li>
                  <button
                    className="dropdown-item"
                    onClick={() => handleScroll('MarketPerformance', 'Market Performance')}
                  >
                    Market Performance
                  </button>
                </li>
                <li>
                  <button
                    className="dropdown-item"
                    onClick={() => handleScroll('ProductFeatures', 'Product Features & Benefits')}
                  >
                    Product Features & Benefits
                  </button>
                </li>
                <li>
                  <button
                    className="dropdown-item"
                    onClick={() => handleScroll('ProductDetails', 'Product Details')}
                  >
                    Product Details
                  </button>
                </li>
                <li>
                  <button
                    className="dropdown-item"
                    onClick={() => handleScroll('ProductRisks', 'Product Notice & Key Risks')}
                  >
                    Product Notice & Key Risks
                  </button>
                </li>
              </ul>
            </div>
          </div>
          <div className={`position-relative has-blur ${show ? "has-blur" : "no-blur"}`}>
            <div ref={sectionRefs["Overview"]} className=" pt-5 ">
              <div className="container pt-3">
                {/* <div className="position-relative zindex-5"></div>
                <div className="d-flex mb-1 flex-row">
                  <img src={`https:${product.productLogo.fields.file.url}`} width={80} height={80} alt={product.productTicker} />
                  <div className="d-flex flex-column ms-3 mt-4">
                    <h2 className="badge dark-mode fc-black fw-bold bg-white fs-xl mb-2" style={{ width: "135px" }}>
                      {product.productTicker}
                    </h2>
                    {product.productCategory && product.productCategory.length > 0 ? <div className="empty-divider"></div> : null}
                    <div className="d-flex pb-4">
                      {product.productCategory &&
                        product.productCategory.map((category) => {
                          return (
                            <span key={category} className="badge tag-badge dark-mode bg-dark fs-sm me-2">
                              {category}
                            </span>
                          );
                        })}
                    </div>
                  </div>
                </div> */}
                <div className="position-relative   px-3">
                  <div className=" mt-3 " >
                    <div className="row" style={{ marginTop: 10 }}>
                      <div className="col-md-8 col-12 ">
                        <div className="d-flex  bg-light ">
                          <div className="d-flex mb-1 flex-row ">
                            <img src={`https://images.ctfassets.net/f7s89bi4a9se/4KHpJTrtuT7ropS5FT0z3N/aeb998ee7a23dac914d5510046f04484/aada.svg`} width={80} height={80} alt="" />
                            <div className="d-flex flex-column ms-3 mt-4">
                              <h2 className="badge dark-mode fc-black fw-bold  fs-xl mb-2" style={{ width: "132px" }}>
                                Fineqia FTSE Cardano Enhanced Yield ETN
                              </h2>
                              <div className="mx-2">
                                Aims to generate additional yield in excess of the FTSE Cardano benchmark
                              </div>
                            </div>
                          </div>
                          <div className="d-flex mb-1 mx-3 flex-row">
                            <div className="d-flex flex-column  mt-4">
                              <h2 className="badge dark-mode fc-black fw-bold fs-xl mb-2" style={{ width: "135px", background: "#f99172" }}>
                                YADA
                              </h2>
                              <div className="empty-divider"></div>
                              <div className="d-flex pb-4">
                                {["YIELD", "INDEXES"].map((category) => {
                                  return (
                                    <span key={category} className="badge tag-badge dark-mode bg-dark fs-sm me-2">
                                      {category}
                                    </span>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        </div>
                        <hr className="hr-space"></hr>
                        <div className="container mt-2">
                          <div className="row g-5">
                            {
                              product.etpDashboardData.data?.map((e) => (
                                <>
                                  <div className="col-md-4">
                                    <div className="card ">
                                      <div className="card-body">
                                        <h3 className="card-text h5">{e.title}</h3>
                                        <h2 className="card-text h6">{e.number}</h2>
                                        {e.date === undefined ? "" : <p className="card-text">{`as of ${e.date}`}</p>}
                                      </div>
                                    </div>
                                  </div>
                                </>
                              ))
                            }


                          </div>
                        </div>
                        <div>
                        </div>
                      </div>


                      <div className="col-md-4 col-12 border-left">
                        <div className="container mt-4">
                          <ul className="list-group card">
                            <li className="list-group-item d-flex border-none  align-items-center">
                              <a href="#">Why invest in a Bitcoin ETN?</a>
                            </li>
                            <li className="list-group-item d-flex border-none align-items-center">
                              <a href="#">Fact Sheet</a>
                            </li>
                            <li className="list-group-item d-flex border-none  align-items-center">
                              <a href="#">KID</a>
                            </li>
                            <li className="list-group-item d-flex border-none align-items-center">
                              <a href="#">Final Terms</a>
                            </li>
                            <li className="list-group-item d-flex border-none align-items-center">
                              <a href="#">Summary</a>
                            </li>
                            <li className="list-group-item d-flex border-none align-items-center">
                              <a href="#">Base Prospectus</a>
                            </li>
                            <li className="list-group-item d-flex border-none align-items-center">
                              <a href="#">Coin Entitlement History</a>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>


                </div>
                {/* <h1>{product.productName}</h1>
                <p className="fs-lg text-dark opacity-70">{product.productTagline}</p> */}
              </div>
            </div>

            <section className="container mt-lg-4 mt-xl-5">
              <div className="row product-mega-wrapper">
                {/* Sidebar */}
                {/* <aside className="col-lg-4 col-md-5 offset-xl-1 order-2 mb-5 content-mega-wrapper">
                  <div className="hide-mobile" style={{ marginTop: "-360px" }}></div>
                  <div className={`product-sidebar navbar-sticky position-sticky 0 pt-5`}>
                    <div>
                      <div className="card-header data-date">
                        Data as of {new Date(entryDate).getDate()}
                        {nth(new Date(entryDate).getDate())} {new Date(entryDate).toLocaleString("en-us", { month: "long" })} {new Date(entryDate).getFullYear()}
                      </div>
                      <div className="card-body">
                        <Link href={`/${uri}/products/how-to-invest`} passHref>
                          <a>
                            <div className="card shadow-sm p-sm-3 invest-cta">How to Invest &#62;</div>
                          </a>
                        </Link>
                      </div>
                      <div className="card-body">
                        <div className="card shadow-sm p-sm-3">
                          <h6 className="mt-0 mb-3">Product Stats</h6>
                          <table className="side-table">
                            <thead></thead>
                            <tbody>
                              <tr>
                                <td>AUM</td>
                                <td>{formatter.format(entries[0]["Aum"])}</td>
                              </tr>
                              <tr>
                                <td>Daily Change</td>
                                <td style={{ color: entries[0]["DailyChange"] > 0 ? "green" : "red", fontWeight: "bold" }}>
                                  {entries[0]["DailyChange"] > 0 ? "+" : ""} {entries[0]["DailyChange"]} {entries[0]["DailyChange"] > 0 ? "↗" : "↘"}
                                </td>
                              </tr>
                              <tr>
                                <td>NAV per Unit</td>
                                <td>{formatter.format(entries[0]["NavPerUnit"])}</td>
                              </tr>
                              <tr>
                                <td>Notes Outstanding</td>
                                <td>{formatter.format(entries[0]["SecuritiesOutstanding"]).split("$")[1]}</td>
                              </tr>
                            </tbody>
                          </table>
                          {product &&
                            Object.entries(product.productKeyFacts).map((item, index) => {
                              return (
                                <div key={index}>
                                  <h6 className="my-3">{item[0]}</h6>
                                  <table className="side-table">
                                    <thead></thead>
                                    <tbody>
                                      {Object.entries(item[1]).map((entry, i) => {
                                        return (
                                          <tr key={i}>
                                            <td>{entry[0]}</td>
                                            {typeof entry[1] === "object" ? (
                                              <td>
                                                {entry[1].map((s, j) => {
                                                  return (
                                                    <div key={j}>
                                                      <span>{s}</span>
                                                      <br />
                                                    </div>
                                                  );
                                                })}
                                              </td>
                                            ) : (
                                              <td key={i}>{entry[1]}</td>
                                            )}
                                          </tr>
                                        );
                                      })}
                                    </tbody>
                                  </table>
                                </div>
                              );
                            })}
                        </div>
                      </div>
                    </div>
                  </div>
                </aside> */}

                {/* Content */}
                <div className="col-xl-7 col-lg-8 col-md-7 order-1 mb-5 content-mega-wrapper">
                  <nav className="mb-5 product-subnav">
                    <ul className="navbar-nav navbar-product me-auto mb-2 mb-lg-0">
                      {/* coreProductDocumentation = true */}
                      <li className="nav-item dropdown dropdown-hover">
                        <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown-1" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                          Core Documents
                        </a>
                        <ul className="dropdown-menu dropdown-menu-md" aria-labelledby="navbarDropdown-1">
                          {documentation &&
                            documentation
                              .filter((doc) => doc.fields.displayOnProducts && doc.fields.coreProductDocumentation)
                              .sort((a, b) => a.fields.displayName.toLowerCase().localeCompare(b.fields.displayName.toLowerCase()))
                              .map((doc, index) => {
                                return doc.fields.documentationFile.length > 1 ? (
                                  <li className="nav-item dropdown dropdown-hover" key={index}>
                                    <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown-1-1" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                      <span className={`bx bxs-${doc.fields.documentationCategoryIcon} pe-2`}></span>
                                      <span>{doc.fields.displayName}</span>
                                    </a>
                                    <ul className="dropdown-menu dropdown-menu-md" aria-labelledby="navbarDropdown-1-1">
                                      {doc.fields.documentationFile.map((file, index) => {
                                        return (
                                          <li key={index} className="py-1">
                                            <Link href={`https:${file.fields.file.url}`} passHref>
                                              <a className="dropdown-item pointer" download={true} target="_blank" rel="noreferrer">
                                                <span className="badge bg-black me-2">{doc.fields.documentationLanguage[0].toUpperCase()}</span> {file.fields.title}
                                              </a>
                                            </Link>
                                          </li>
                                        );
                                      })}
                                    </ul>
                                  </li>
                                ) : (
                                  <li key={index} className="nav-item px-3">
                                    <Link href={`https:${doc.fields.documentationFile[0].fields.file.url}`} passHref>
                                      <span className="nav-link pointer">
                                        <span className={`bx bxs-${doc.fields.documentationCategoryIcon} pe-2`}></span>
                                        <span>{doc.fields.displayName}</span>
                                      </span>
                                    </Link>
                                  </li>
                                );
                              })}
                        </ul>
                      </li>

                      {/* coreProductDocumentation = false */}
                      <li className="nav-item dropdown dropdown-hover">
                        <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown-2" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                          Other Documents
                        </a>
                        <ul className="dropdown-menu dropdown-menu-md" aria-labelledby="navbarDropdown-2">
                          {documentation &&
                            documentation
                              .filter((doc) => doc.fields.displayOnProducts && !doc.fields.coreProductDocumentation)
                              .sort((a, b) => a.fields.displayName.toLowerCase().localeCompare(b.fields.displayName.toLowerCase()))
                              .map((doc, index) => {
                                return doc.fields.documentationFile.length > 1 ? (
                                  <li className="nav-item dropdown dropdown-hover" key={index}>
                                    <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown-2-2" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                      <span className={`bx bxs-${doc.fields.documentationCategoryIcon} pe-2`}></span>
                                      <span>{doc.fields.displayName}</span>
                                    </a>
                                    <ul className="dropdown-menu dropdown-menu-md" aria-labelledby="navbarDropdown-2-2">
                                      {doc.fields.documentationFile.map((file, index) => {
                                        return (
                                          <li key={index} className="py-1">
                                            <Link href={`https:${file.fields.file.url}`} passHref>
                                              <a className="dropdown-item pointer" download={true} target="_blank" rel="noreferrer">
                                                <span className="badge bg-black me-2">{doc.fields.documentationLanguage[0].toUpperCase()}</span> {file.fields.title}
                                              </a>
                                            </Link>
                                          </li>
                                        );
                                      })}
                                    </ul>
                                  </li>
                                ) : (
                                  <li key={index} className="nav-item px-3">
                                    <Link href={`https:${doc.fields.documentationFile[0].fields.file.url}`} passHref>
                                      <span className="nav-link pointer">
                                        <span className={`bx bxs-${doc.fields.documentationCategoryIcon} pe-2`}></span>
                                        <span>{doc.fields.displayName}</span>
                                      </span>
                                    </Link>
                                  </li>
                                );
                              })}
                        </ul>
                      </li>
                    </ul>
                  </nav>

                  <h2 ref={sectionRefs["Description"]} className="h3 pb-md-2 pb-lg-3 heading-orange">Description</h2>
                  <div className="prose prose-slate" dangerouslySetInnerHTML={{ __html: md.render(product.productDescription) }}></div>

                  {/* Chart */}
                  {product.productMarketPerformanceVisibility && (
                    <>
                      <h2 ref={sectionRefs["MarketPerformance"]} className="h3 pt-5 pb-md-2 pb-lg-3 heading-orange">Market Performance</h2>
                      <div style={{ position: "relative", height: "380px" }}>{graph && <Line options={options} data={graph} />}</div>
                      <small className="prose prose-slate mt-3 d-block fs-xs" dangerouslySetInnerHTML={{ __html: md.render(product.productMarketPerformanceSourceAndMessage) }}></small>
                    </>
                  )}

                  <h2 ref={sectionRefs["ProductFeatures"]} className="h3 pt-5 pb-md-3 pb-lg-4 mb-md-4 heading-orange">Product Features & Benefits</h2>
                  <div className="steps steps-sm">
                    {product &&
                      product.productBenefits.map((prod, index) => {
                        return (
                          <div className="step" key={index}>
                            <div className="step-number">
                              <div className="step-number-inner">
                                <img src={prod.fields.benefitIcon.fields.file.url} alt="image" className="p-2" />
                              </div>
                            </div>
                            <div className="step-body">
                              <h4 className="mb-2">{prod.fields.benefitName}</h4>
                              <p className="mb-0">{prod.fields.benefitDescription}</p>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                  <h2 ref={sectionRefs["ProductDetails"]} className="h3 pt-5 pb-md-3 pb-lg-4 mb-md-4 heading-orange">Product Details</h2>
                  <div className="prose prose-slate" dangerouslySetInnerHTML={{ __html: md.render(product.productFurtherDetails) }}></div>
                  <h2 ref={sectionRefs["ProductRisks"]} className="h3 pt-5 pb-md-3 pb-lg-4 mb-md-4 heading-orange">Product Notice & Key Risks</h2>
                  <div className="prose prose-slate" dangerouslySetInnerHTML={{ __html: md.render(product.productNotice) }}></div>
                </div>
              </div>
            </section>

            <div className="pt-5 pb-4 border-top">
              <div className="container pt-3">
                <div className="trading-info-wrap">
                  <div className="info border-end" style={{ padding: "0 30px 0 0" }}>
                    <h6>Trading Information</h6>
                    <table className="side-table info">
                      <thead>
                        <tr className="header">
                          {product.productTradingInformation.headings.map((heading, index) => {
                            return (
                              <th className="fs-small" key={index}>
                                {heading}
                              </th>
                            );
                          })}
                        </tr>
                      </thead>
                      <tbody>
                        {product.productTradingInformation.data.map((d, index) => {
                          return (
                            <tr key={index}>
                              {d.items.map((i, j) => {
                                return typeof i === "object" ? (
                                  i.length !== 1 ? (
                                    <td>
                                      {i.map((x, z) => (
                                        <span className="d-block" key={z}>
                                          {x}
                                          <br />
                                        </span>
                                      ))}
                                    </td>
                                  ) : (
                                    <td key={j}>{i[0]}</td>
                                  )
                                ) : (
                                  <td key={j}>{i}</td>
                                );
                              })}
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                  <div className="info" style={{ padding: "0 0 0 30px" }}>
                    <h6>Underlying Assets</h6>
                    <table className="side-table info right">
                      <thead>
                        <tr className="header">
                          <th className="fs-small">Cryptocurrency</th>
                          <th className="fs-small">Weighting</th>
                          <th className="fs-small">Quantity per ETP</th>
                          <th className="fs-small">Reference Price</th>
                        </tr>
                      </thead>
                      {/* <tbody>
                        {entries[0] &&
                          entries[0].Assets.map((asset) => {
                            return (
                              <tr key={asset.DigitalAsset}>
                                <td>{asset.DigitalAsset}</td>
                                <td>{asset.Weighting}%</td>
                                <td>{formatter.format(asset["QuantityPerEtp"]).split("$")[1]}</td>
                                <td>{formatter.format(asset["ReferencePrice"])}</td>
                              </tr>
                            );
                          })}
                      </tbody> */}
                    </table>
                  </div>
                </div>
              </div>
            </div>

            <div className="py-4" style={{ background: "#ddd" }}>
              <div className="container pt-3 greyscale-partners">
                {product &&
                  product.productPartners.map((item, index) => {
                    return (
                      <div key={index} className="partner-image">
                        <img src={`https://${item.fields.file.url}`} alt="partner" />
                      </div>
                    );
                  })}
              </div>
            </div>

            <div className="pt-5 pb-4">
              <div className="container pt-3" style={{ maxWidth: "800px" }}>
                <h1>Research</h1>
                <div className="prose prose-slate" dangerouslySetInnerHTML={{ __html: md.render(product.productResearchDescription) }}></div>
                <div className="research-cards">
                  {product &&
                    product.productResearchSpecifics &&
                    product.productResearchSpecifics.map((research, index) => {
                      return (
                        <>
                          <Link href="/research" passHref>
                            <a className="mt-2 d-block">
                              <div className="card overflow-hidden" key={index}>
                                <div className="row g-0">
                                  {research.fields.researchImage && <div className="col-sm-4 bg-repeat-0 bg-size-cover " style={{ backgroundPosition: "center", backgroundImage: `url(https:${research.fields.researchImage.fields.file.url || ""})`, minHeight: `12rem` }}></div>}
                                  {!research.fields.researchImage && (
                                    <div className="col-sm-4 d-flex align-items-center">
                                      <i className="display-10 bx bxs-file-find mx-auto"></i>
                                    </div>
                                  )}
                                  <div className="col-sm-8">
                                    <div className="card-body">
                                      <h5 className="card-title">{research.fields.researchName}</h5>
                                      <p className="card-text fs-sm">{research.fields.researchDescription}</p>
                                    </div>
                                    <div className="card-footer d-flex">
                                      <p className="badge bg-primary rounded-pill">{research.fields.reportDate}</p>
                                      <p className="badge bg-secondary ms-2 rounded-pill">{research.fields.researchCategory[0]}</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </a>
                          </Link>
                        </>
                      );
                    })}
                </div>
              </div>
            </div>

            {/* Custom footer */}
            <footer className="footer pb-4 pt-5 bg-secondary product-footer">
              <div className="container">
                <div className="row">
                  <div className="prose prose-slate" style={{ fontSize: "16px" }} dangerouslySetInnerHTML={{ __html: md.render(product.productDisclaimer) }}></div>
                </div>
              </div>
            </footer>
          </div>
        </Layout>
      </>
    );
  }
}

export async function getStaticPaths() {
  const response = await fetchContent({
    components: ["productsEtp"],
  });
  const getContent = (type) => response.find((item) => item.type === type);
  const content = getContent("productsEtp");

  const regions = getRegions();

  let pathsWithRegions = regions
    .map((region) => {
      return content.data.items.map((item) => ({ params: { region: region, id: item.fields.productIdName } }));
    })
    .flat();

  // const paths = content.data.items.map((item) => ({ params: { id: item.fields.productIdName, region: "eu" } }));
  const paths = pathsWithRegions;
  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const response = await fetchContent({
    components: ["productsEtp", "socialMedia"],
  });
  const getContent = (type) => response.find((item) => item.type === type);
  const content = getContent("productsEtp");
  const socialContent = getContent("socialMedia");

  // fix for docs
  content.data.items = content.data.items.map((item) => {
    const documentation = item.fields.productDocumentation;
    delete item.fields.productDocumentation;
    return { ...item, documentation };
  });

  const product = content.data.items.filter((item) => item.fields.productIdName === params.id)[0] || {};
  return {
    props: {
      product: product.fields,
      documentation: product.documentation,
      socialContent,
    },
    revalidate: 300,
  };
}
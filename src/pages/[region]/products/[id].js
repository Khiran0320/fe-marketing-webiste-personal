/* eslint-disable @next/next/no-img-element */
import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { fetchContent } from "@lib/contenful";
import { getRegions } from "@utils/regions";
import { useAtom } from "jotai";
import Head from "next/head";
import Link from "next/link";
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
import FAQSection from "@components/TradingDropdown";
import Grid from "@components/grid";
import { regionToURI } from "@utils/regionToURI";
export default function Product({ product, documentation, socialContent }) {
  console.log(product.pdfData)
  const [graph, setGraph] = useState(null);
  const [region, setRegion] = useAtom(regionAtom);
  const [show, setShow] = useAtom(consentAtom);
  const [extra, setExtra] = useAtom(consentExtraAtom);
  const [excluded, setExcluded] = useAtom(excludeRegion);
  const [uri, setUri] = useAtom(uriAction);
  const router = useRouter();
  const [currentSection, setCurrentSection] = useState('Overview');
  const [showTopBar, setShowTopBar] = useState(false);
  const [data, setData] = useState(null);
  const [kiidPdfUrl, setKiidPdfUrl] = useState('');
  const [factsheetPdfUrl, setFactsheetPdfUrl] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => setIsOpen(!isOpen);

  useEffect(() => {
    async function fetchData() {
      try {
        const kiidResponse = await fetch("/api/kiid");
        const factsheetResponse = await fetch("/api/factsheet");

        if (!kiidResponse.ok || !factsheetResponse.ok) {
          console.error("Failed to fetch one or more PDFs.");
          return;
        }

        const kiidBlob = await kiidResponse.blob();
        const factsheetBlob = await factsheetResponse.blob();

        const kiidPdfUrl = URL.createObjectURL(kiidBlob);
        const factsheetPdfUrl = URL.createObjectURL(factsheetBlob);

        setKiidPdfUrl(kiidPdfUrl);
        setFactsheetPdfUrl(factsheetPdfUrl);
      } catch (error) {
        console.error("Error fetching data: ", error);
      }
    }

    fetchData();

    // Cleanup to revoke blob URLs on component unmount
    return () => {
      if (kiidPdfUrl) URL.revokeObjectURL(kiidPdfUrl);
      if (factsheetPdfUrl) URL.revokeObjectURL(factsheetPdfUrl);
    };
  }, []);


  useEffect(() => {
    setRegion(region);
    setUri(regionToURI(region));

  }, [region, setRegion, setUri]);

  const formatDate = (dateString) => {
    if (!dateString) return ""; // Handle undefined or empty strings
    const parts = dateString.split("-"); // Split the string into parts
    const fixedDate = `${parts[0]}-${parts[2]}-${parts[1]}`; // Rearrange to YYYY-MM-DD
    const date = new Date(fixedDate); // Create a valid Date object
    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(date); // Format the date to "16 Dec 2024"
  };
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/api/proxy");
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        const result = await response.json();
        setData(result);
        console.log(result.fundData[0].navUsd)
        console.log(result.fundData[0])
      } catch (err) {
        console.log(err.message);
      }
    };

    fetchData();
  }, []);



  const SECTIONS = {
    OVERVIEW: 'Overview',
    DESCRIPTION: 'Description',
    PRODUCT_DETAILS: 'Product Details',
    PRODUCT_RISKS: 'Product Risks',
    TRADING_INFORMATION: 'Trading Information',
  };

  const sectionRefs = {
    [SECTIONS.OVERVIEW]: useRef(null),
    [SECTIONS.DESCRIPTION]: useRef(null),
    [SECTIONS.PRODUCT_DETAILS]: useRef(null),
    [SECTIONS.PRODUCT_RISKS]: useRef(null),
    [SECTIONS.TRADING_INFORMATION]: useRef(null),
  };


  const handleScroll = (section, sectionLabel) => {
    const element = sectionRefs[section]?.current;
    if (element) {
      // Custom scroll with offset
      const offset = 40; // Adjust this value to scroll up or down by custom pixels
      const top = element.offsetTop + offset;

      window.scrollTo({
        top: top,
        behavior: "smooth",
      });
      setCurrentSection(sectionLabel);
    }
  };

  useEffect(() => {
    const handleScrollPosition = () => {
      const scrollY = window.scrollY;
      let activeSection = currentSection;

      for (const [section, ref] of Object.entries(sectionRefs)) {
        if (ref.current) {
          const sectionTop = ref.current.offsetTop - window.innerHeight / 4;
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

    window.addEventListener("scroll", handleScrollPosition);
    return () => window.removeEventListener("scroll", handleScrollPosition);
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
        data: data["ftse"]?.map((item) => {
          return {
            data: JSON.parse(item["EtpIntegrationsData"]),
            timestamp: item["RecordDateTime"],
          };
        }),
      };

      let graphLabels = ftse?.data?.map((item) => {
        const timestamp = item.timestamp;
        const date = new Date(timestamp * 1000);
        const day = date.getDate();
        const month = date.toLocaleString("en-us", { month: "short" });
        const hour = date.getHours().toString().padStart(2, "0"); // Ensure two digits
        const minute = date.getMinutes().toString().padStart(2, "0"); // Ensure two digits
        return `${day} ${month} ${hour}:${minute}`;
      });

      graphLabels = graphLabels?.reverse();
      graphLabels = graphLabels?.map((item, index) => {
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
          data: crypto?.data?.map((i) => i[1]),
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
          data: ftse.data?.map((i) => i.data["Settlement Price"]),
        },
      ];

      setGraph({
        labels: graphLabels,
        datasets: graphDatasets,
      });
    };
    loadPerformance();
  }, [product.productDomicile, product.productUsers, region, router.events, setExcluded, setExtra, setRegion, setShow]);
  // Format numbers with commas
  const formatNumber = (number) => {
    if (typeof number === "number") {
      return new Intl.NumberFormat('en-US').format(number);
    }
    return number;
  };
  const updatedData = product.etpDashboardData.data.map((item) => {
    if (item.title === "Total Net Assets") {
      return {
        ...item,
        number: `€${formatNumber(data?.fundData[0].aumEur)}` || item.values,
      };
    }

    return item;
  });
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

  if (region) {
    const getContent = (type) => [socialContent].find((item) => item.type === type);
    return (
      <>

        <Head>
          <title>Fineqia - Products - {product.productName}</title>
        </Head>
        <Layout darkModeFooter={true} socials={getContent("socialMedia")}>
          <div className="p-2" style={{ marginTop: "95px", background: "#f99172", color: "black", fontSize: "0.8em", fontWeight: "bold" }}>
            <div className="container text-justify">{product.productsWarning}</div>
          </div>
          <div className={`container topBar accordion-item border-none top ${showTopBar ? 'visible' : ''}`}>
            {showTopBar ? <>
              <p className="cool-heading margin-none">ADA | ETN</p>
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
                    onClick={() => handleScroll(SECTIONS.PRODUCT_DETAILS, 'Product Details')}
                  >
                    Product Details
                  </button>
                </li>
                <li>
                  <button
                    className="dropdown-item"
                    onClick={() => handleScroll(SECTIONS.TRADING_INFORMATION, 'Trading Information')}
                  >
                    Trading Information
                  </button>
                </li>
                <li>
                  <button
                    className="dropdown-item"
                    onClick={() => handleScroll(SECTIONS.PRODUCT_RISKS, 'Product Notice & Key Risks')}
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
                <div className="position-relative   px-3">
                  <div className=" mt-3 " >
                    <div className="row" style={{ marginTop: 10 }}>
                      <div className="col-md-8 col-12 ">
                        <div className="d-flex   ">
                          <div className="d-flex mb-1 flex-row ">
                            <img src={`https://images.ctfassets.net/f7s89bi4a9se/4KHpJTrtuT7ropS5FT0z3N/aeb998ee7a23dac914d5510046f04484/aada.svg`} width={80} height={80} alt="" />
                            <div className="d-flex flex-column ms-3 mt-4">
                              <h5 className="mx-2" >
                                Fineqia FTSE Cardano Enhanced Yield ETN
                              </h5>
                              <div className="mx-2">
                                Aims to generate additional yield in excess of the FTSE Cardano benchmark
                              </div>
                            </div>
                          </div>
                          <div className="d-flex mb-1 mx-3 flex-row">
                            <div className="d-flex center flex-column  mt-4">
                              <h2 className="badge dark-mode fc-black fw-bold fs-xl mb-2" style={{ width: "135px", background: "#f99172" }}>
                                YADA
                              </h2>
                              <Link href={`/${uri}/products/how-to-invests`}>
                                <h2 className="link-data mb-2" >
                                  Invest Now
                                </h2>
                              </Link>
                            </div>
                          </div>
                        </div>
                        <hr className="hr-space"></hr>
                        <div className="container mt-2">
                          <div className="row g-5">
                            <div className="col-md-4">
                              <div className="card ">
                                <div className="card-body">
                                  <h3 className="card-text h5">Yield</h3>
                                  <h2 className="card-text h5">{data?.fundData[0].yield}</h2>
                                  <p className="card-text">
                                    <p className="card-text">
                                      {data?.fundData[0].navUsd === undefined
                                        ? ""
                                        : `as  of ${formatDate(data?.fundData[0].date)}`}
                                    </p>
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="col-md-4">
                              <div className="card ">
                                <div className="card-body">
                                  <h3 className="card-text h5">NAV EUR</h3>
                                  <h2 className="card-text h5"> €{data?.fundData[0].navEur}</h2>
                                  <p className="card-text">
                                    {data?.fundData[0].navUsd === undefined
                                      ? ""
                                      : `as of ${formatDate(data?.fundData[0].date)}`}
                                  </p>
                                </div>
                              </div>
                            </div>

                            {/* <div className="col-md-4">
                              <div className="card ">
                                <div className="card-body">
                                  <h3 className="card-text h5">Total Net Assets</h3>
                                  <h2 className="card-text h5">{data?.fundData[0].aumEur}</h2>
                                  <p className="card-text">
                                    {data?.fundData[0].navUsd === undefined
                                      ? ""
                                      : `as of ${formatDate(data?.fundData[0].date)}`}
                                  </p>
                                </div>
                              </div>
                            </div>  */}

                            {
                              updatedData?.map((e) => (
                                <>
                                  <div className="col-md-4">
                                    <div className="card ">
                                      <div className="card-body">
                                        <h3 className="card-text h5">{e.title}</h3>
                                        <h2 className="card-text h5">{e.number}</h2>
                                        {e.date === "null" ?
                                          "" :
                                          <p className="card-text">
                                            {data?.fundData[0].navUsd === undefined
                                              ? ""
                                              : `as  of ${formatDate(data?.fundData[0].date)}`}
                                          </p>
                                        }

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
                          <ul className="list-group">
                            {product.pdfData.slice(0, 3).map((e) => (
                              <li key={e.fields.file.fileName} className="list-group-item d-flex border-none align-items-center">
                                <a href={e.fields.file.url} download={`${e.fields.file.fileName}`}>
                                  {e.fields.title}
                                </a>
                              </li>
                            ))}

                            {product.pdfData.length > 3 && (
                              <li onClick={toggleDropdown} className="dropdown-container list-group-item d-flex border-none align-items-center">
                                More Documents
                                <ul className={`dropdown-menu_1 dropdown-menu ${isOpen ? "show" : ""}`}>
                                  {product.pdfData.slice(3).map((e) => (
                                    <li key={e.fields.file.fileName} className="ml-4 list-group-item d-flex border-none align-items-center">
                                      <a href={e.fields.file.url} download={`${e.fields.file.fileName}`}>
                                        {e.fields.title}
                                      </a>
                                    </li>
                                  ))}
                                </ul>
                              </li>
                            )}
                          </ul>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>

              </div>
            </div>

            <section className="container mt-lg-4 mt-xl-5">
              <div className="row product-mega-wrapper">
                <div className="col-xl-7 col-lg-8 col-md-7 order-1 mb-5 content-mega-wrapper">
                  <h2 ref={sectionRefs["Description"]} className="h3 pb-md-2 pb-lg-3 heading-orange">Description</h2>
                  <div className="prose prose-slate" dangerouslySetInnerHTML={{ __html: md.render(product.productDescription) }}></div>
                </div>
              </div>
            </section>

            <div className="pb-4 ">
              <div className="container">
                <h2 ref={sectionRefs[SECTIONS.PRODUCT_DETAILS]} className="h3 pt-5 pb-md-3   heading-orange">Product Details</h2>
                <Grid productdetails={product} Productdata={data} />
              </div>
              <div className="container">
                <h2 ref={sectionRefs[SECTIONS.TRADING_INFORMATION]} className="h3 pt-5 pb-md-3 pb-lg-4 mb-md-4 heading-orange">Trading Information</h2>
                <FAQSection productData={product} />
              </div>
              <div className="container">
                <h2 ref={sectionRefs[SECTIONS.PRODUCT_DETAILS]} className="h3 pt-5 pb-md-3   heading-orange">How to Invest</h2>
              </div>
              <div className="container">
                <h2 ref={sectionRefs[SECTIONS.PRODUCT_RISKS]} className="h3 pt-5 pb-md-3 pb-lg-4 mb-md-4 heading-orange">Product Notice & Key Risks</h2>
                <div className="prose prose-slate" dangerouslySetInnerHTML={{ __html: md.render(product.productNotice) }}></div>
              </div>

            </div>
            {/* 
            <div className="py-4" style={{ background: "#" }}>
              <div className="container pt-3 greyscale-partners ">
                {product &&
                  product.productPartners.map((item, index) => {
                    return (
                      <div key={index} className="partner-image">
                        <img src={`https://${item.fields.file.url}`} alt="partner" />
                      </div>
                    );
                  })}
              </div>
            </div> */}
            {/* <li className="list-group-item d-flex border-none align-items-center">
                              <a href={factsheetPdfUrl} download="Factsheet.pdf">
                                Factsheet
                              </a>
                            </li>
                            <li className="list-group-item d-flex border-none align-items-center">
                              Final form
                            </li> */}
            <div className="py-4 bg-gray" style={{ background: "#" }}>
              <div className="container pt-3 greyscale-partners ">

                <div className="partner-image">
                  <img className="images_Product2 " src="/assets/partners/apex-logo.png" alt="partner" />
                </div>
                <div className="partner-image">
                  <img className="images_Product" src="/assets/partners/copper.png" alt="partner" />
                </div>
                <div className="partner-image2">
                  <img className="images_Product3" src="/assets/partners/ftse.png" alt="partner" />
                </div>
                <div className="partner-image">
                  <img className="images_Product" src="/assets/partners/wavw.png" alt="partner" />
                </div>

              </div>
            </div>

            <div className=" pb-4 mb-8 ">
              <div className="container pt-3" >
                <h2 className="h3 pt-5 pb-md-3 pb-lg-4 mb-md-4 heading-orange">Contact </h2>
                <div className="flext w-full ">
                  {product?.contact?.data.map((e, index) => (
                    <div key={index} className="flex ">
                      <div className="flex gap-1 mb-2" >
                        <p className="bold-text">
                          {e.label}:
                        </p>
                        <p className="flex" >
                          {e.value}
                        </p>
                      </div>
                    </div>
                  ))}


                </div>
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

/* eslint-disable @next/next/no-img-element */
import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { fetchContent } from "@lib/contenful";
import { getRegions } from "@utils/regions";
import { useAtom } from "jotai";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState, useRef } from "react";
import FAQSection from "@components/TradingDropdown";
import Grid from "@components/grid";
import { consentAtom, consentExtraAtom, excludeRegion, regionAtom, uriAction } from "@utils/atom";

const md = require("markdown-it")({
  html: true,
});

const SECTIONS = {
  OVERVIEW: 'Overview',
  DESCRIPTION: 'Description',
  PRODUCT_DETAILS: 'Product Details',
  PRODUCT_RISKS: 'Product Risks',
  TRADING_INFORMATION: 'Trading Information',
};


const getKidText = (region) => {
  const kidTextMap = {
    'Italy': 'k i di',
    'France': 'ka i dé',
    'Germany': 'ka i dé',
    'Austria': 'ka i dé'
  };
  return kidTextMap[region] || 'KID';
};
export default function Product({ product, socialContent }) {
  const filteredPdfData = product.pdfData.filter(
    (item) => !["IT", "FR", "DE", "ITS", "FRS", "DES"].includes(item.fields.description)
  );

  const KID_IT = product.pdfData.filter(
    (item) => ["IT"].includes(item.fields.description)
  );
  const KID_FR = product.pdfData.filter(
    (item) => ["FR"].includes(item.fields.description)
  );
  const KID_DE = product.pdfData.filter(
    (item) => ["DE"].includes(item.fields.description)
  );
  const Iss_IT = product.pdfData.filter(
    (item) => ["ITS"].includes(item.fields.description)
  );
  const Iss_FR = product.pdfData.filter(
    (item) => ["FRS"].includes(item.fields.description)
  );
  const Iss_DE = product.pdfData.filter(
    (item) => ["DES"].includes(item.fields.description)
  );

  const getKidText = (region) => {
    const kidTextMap = {
      'Italy': KID_IT[0]?.fields.file.url,
      'France': KID_FR[0]?.fields.file.url,
      'Germany': KID_DE[0]?.fields.file.url,
      'Austria': KID_DE[0]?.fields.file.url,
    };
    return kidTextMap[region] || kiidPdfUrl;
  };

  const getIssText = (region) => {
    const IssTextMap = {
      'Italy': Iss_IT[0]?.fields.file.url,
      'France': Iss_FR[0]?.fields.file.url,
      'Germany': Iss_DE[0]?.fields.file.url,
      'Austria': Iss_DE[0]?.fields.file.url,
    };
    return IssTextMap[region];
  };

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


  // Get dynamic KID text based on region
  const kidText = getKidText(region);
  const ISSTest = getIssText(region);
  const sectionRefs = {
    [SECTIONS.OVERVIEW]: useRef(null),
    [SECTIONS.DESCRIPTION]: useRef(null),
    [SECTIONS.PRODUCT_DETAILS]: useRef(null),
    [SECTIONS.PRODUCT_RISKS]: useRef(null),
    [SECTIONS.TRADING_INFORMATION]: useRef(null),
  };

  const toggleDropdown = () => setIsOpen(!isOpen);

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const parts = dateString.split("-");
    const fixedDate = `${parts[0]}-${parts[2]}-${parts[1]}`;
    const date = new Date(fixedDate);
    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(date);
  };

  const formatNumber = (number) => {
    if (typeof number === "number") {
      return new Intl.NumberFormat('en-US').format(number);
    }
    return number;
  };

  const handleScroll = (section, sectionLabel) => {
    const element = sectionRefs[section]?.current;
    if (element) {
      const offset = 90;
      const top = element.offsetTop + offset;
      window.scrollTo({
        top: top,
        behavior: "smooth",
      });
      setCurrentSection(sectionLabel);
    }
  };


  useEffect(() => {
    const fetchPDFs = async () => {
      try {
        const [kiidResponse, factsheetResponse] = await Promise.all([
          fetch("/api/kiid"),
          fetch("/api/factsheet")
        ]);

        if (!kiidResponse.ok || !factsheetResponse.ok) {
          console.error("Failed to fetch one or more PDFs.");
          return;
        }

        const [kiidBlob, factsheetBlob] = await Promise.all([
          kiidResponse.blob(),
          factsheetResponse.blob()
        ]);

        const kiidUrl = URL.createObjectURL(kiidBlob);
        const factsheetUrl = URL.createObjectURL(factsheetBlob);

        setKiidPdfUrl(kiidUrl);
        setFactsheetPdfUrl(factsheetUrl);
      } catch (error) {
        console.error("Error fetching PDFs: ", error);
      }
    };

    fetchPDFs();

    return () => {
      if (kiidPdfUrl) URL.revokeObjectURL(kiidPdfUrl);
      if (factsheetPdfUrl) URL.revokeObjectURL(factsheetPdfUrl);
    };
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/api/proxy");
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        const result = await response.json();
        setData(result);
      } catch (err) {
        console.error("API fetch error:", err.message);
      }
    };

    fetchData();
  }, []);

  // Handle scroll position and active section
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

      setShowTopBar(scrollY > 5);
    };

    window.addEventListener("scroll", handleScrollPosition);
    return () => window.removeEventListener("scroll", handleScrollPosition);
  }, [currentSection]);
  useEffect(() => {
    const exitingFunction = () => setShow(false);
    router.events.on("routeChangeComplete", exitingFunction);

    const handleConsent = async () => {
      const consentAgreed = sessionStorage.getItem("consentAgreed");
      const investorType = sessionStorage.getItem("consentInvestor");
      const correctRegion = product?.productDomicile?.filter((p) => p.fields)?.find((p) => p.fields.regionOrCountryName === region);
      const correctInvestorType = product?.productUsers?.find((p) => p.fields.userType === investorType);

      try {
        const contentItems = await fetch(`${process.env.NEXT_PUBLIC_API_URL}loader?needs=productsConsent`);
        const content = await contentItems.json();
        const decline = content.data[0].fields.consentProductDecline;
        localStorage.setItem("consent-legal", content.data[0].fields.productsLegalNotice);

        // Updated shouldShowModal logic based on the pattern you provided
        const shouldShowModal = (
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

        // Alternative logic if you want to show modal when consent is needed OR when region/investor combination requires it
        // const shouldShowModalAlternative = (
        //   consentAgreed === null || 
        //   (investorType === "Individual Investor" && ["United Kingdom", "Other Country", "United States", "Canada"].includes(region)) ||
        //   (investorType === "Institutional Investor" && ["United Kingdom", "United States", "Canada", "Other Country"].includes(region)) ||
        //   (investorType === "Other" && ["United Kingdom", "United States", "Canada", "Other Country"].includes(region))
        // );

        if (shouldShowModal) {
          setShow(true);
          document.body.classList.add("has-modal-open");

          if (!correctRegion || !correctInvestorType) {
            setExcluded(region || investorType);
            setExtra(decline);
          }
        } else {
          setExcluded(null);
          setExtra(null);
        }
      } catch (error) {
        console.error("Error loading consent content:", error);
      }
    };

    handleConsent();

    return () => {
      router.events.off("routeChangeComplete", exitingFunction);
    };
  }, [product?.productDomicile, product?.productUsers, region, router.events, setExcluded, setExtra, setShow]);
  // useEffect(() => {
  //   const exitingFunction = () => setShow(false);
  //   router.events.on("routeChangeComplete", exitingFunction);

  //   const handleConsent = async () => {
  //     const consentAgreed = sessionStorage.getItem("consentAgreed");
  //     const investorType = sessionStorage.getItem("consentInvestor");
  //     const correctRegion = product.productDomicile.filter((p) => p.fields).find((p) => p.fields.regionOrCountryName === region);
  //     const correctInvestorType = product.productUsers.find((p) => p.fields.userType === investorType);

  //     try {
  //       const contentItems = await fetch(`${process.env.NEXT_PUBLIC_API_URL}loader?needs=productsConsent`);
  //       const content = await contentItems.json();
  //       const decline = content.data[0].fields.consentProductDecline;
  //       localStorage.setItem("consent-legal", content.data[0].fields.productsLegalNotice);

  //       const shouldShowModal = (
  //         (consentAgreed === null && region !== null && correctRegion) ||
  //         (consentAgreed !== null && region !== null && !correctRegion) ||
  //         (consentAgreed === null && region !== null && !correctRegion) ||
  //         (consentAgreed === null && investorType !== null && !correctInvestorType)
  //       );

  //       if (shouldShowModal) {
  //         setShow(true);
  //         document.body.classList.add("has-modal-open");

  //         if (!correctRegion || !correctInvestorType) {
  //           setExcluded(region || investorType);
  //           setExtra(decline);
  //         }
  //       } else {
  //         setExcluded(null);
  //         setExtra(null);
  //       }
  //     } catch (error) {
  //       console.error("Error loading consent content:", error);
  //     }
  //   };

  //   handleConsent();

  //   return () => {
  //     router.events.off("routeChangeComplete", exitingFunction);
  //   };
  // }, [product.productDomicile, product.productUsers, region, router.events, setExcluded, setExtra, setShow]);

  if (!region) return null;

  const getContent = (type) => [socialContent].find((item) => item.type === type);

  const updatedData = product.etpDashboardData.data.map((item) => {
    if (item.title === "Total Net Assets") {
      return {
        ...item,
        number: `€${formatNumber(data?.fundData[0].aumEur)}` || item.values,
      };
    }

    if (item.title === "NAV") {
      return {
        ...item,
        number: `€${data?.fundData[0]?.navEur?.toFixed(2)}` || item.values,
      };
    }
    return item;
  });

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
          {showTopBar ? (
            <p className="cool-heading margin-none">ADA | ETN</p>
          ) : (
            <Breadcrumb />
          )}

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
              {Object.entries(SECTIONS).map(([key, label]) => (
                <li key={key}>
                  <button
                    className="dropdown-item"
                    onClick={() => handleScroll(key, label)}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={`position-relative has-blur ${show ? "has-blur" : "no-blur"}`}>
          {/* Overview Section */}
          <div ref={sectionRefs["Overview"]} className="pt-5">
            <div className="container pt-3">
              <div className="position-relative px-3">
                <div className="mt-3">
                  <div className="row" style={{ marginTop: 10 }}>
                    <div className="col-md-8 col-12">
                      <div className="d-flex flex-data">
                        <div className="d-flex mb-1 flex-data flex-row">
                          <img src={`https://images.ctfassets.net/f7s89bi4a9se/4KHpJTrtuT7ropS5FT0z3N/aeb998ee7a23dac914d5510046f04484/aada.svg`} width={80} height={80} alt="" />
                          <div className="d-flex flex-column ms-3 mt-4">
                            <h5 className="mx-2">
                              Fineqia FTSE Cardano Enhanced Yield ETN
                            </h5>
                            <div className="mx-2">
                              Aims to generate additional yield in excess of the FTSE Cardano benchmark
                            </div>
                          </div>
                        </div>
                        <div className="d-flex mb-1 mx-3 flex-row">
                          <div className="d-flex center flex-column mt-4">
                            <h2 className="badge dark-mode fc-black fw-bold fs-xl mb-2" style={{ width: "135px", background: "#f99172" }}>
                              YADA
                            </h2>
                            <Link href={`/${uri}/products/how-to-invest`}>
                              <h2 className="link-data mb-2">
                                Invest Now
                              </h2>
                            </Link>
                          </div>
                        </div>
                      </div>

                      <hr className="hr-space"></hr>

                      <div className="container mt-2">
                        <div className="row g-5">
                          {updatedData?.map((e, index) => (
                            <div key={index} className="col-md-4">
                              <div className="card">
                                <div className="card-body">
                                  <h3 className="card-text h5">{e.title}</h3>
                                  <h2 className="card-text h5">{e.number}</h2>
                                  {e.date !== "null" && (
                                    <p className="card-text">
                                      {data?.fundData[0]?.navUsd !== undefined
                                        ? `as of ${formatDate(data?.fundData[0].date)}`
                                        : ""}
                                    </p>
                                  )}
                                  <p className="card-text">{e.text}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="col-md-4 col-12 border-left">
                      <div className="container mt-4">
                        <ul className="list-group list-data">
                          <li className="list-group-item d-flex border-none align-items-center">
                            <a href={factsheetPdfUrl} >
                              FactSheet
                            </a>
                          </li>
                          <li className="list-group-item d-flex border-none align-items-center">
                            <a href={kidText} >
                              KID
                            </a>
                          </li>
                          {product.pdfData.slice(2, 3).map((e) => (
                            <li key={e.fields.file.fileName} className="list-group-item d-flex border-none align-items-center">
                              <a href={e.fields.file.url} download={`finalTerms.pdf`}>
                                {e.fields.title}
                              </a>
                            </li>
                          ))}
                          {filteredPdfData.slice(3).map((e) => (
                            e.fields.description === "ISSEN" ? (
                              <li key={e.fields.file.fileName} className="list-group-item d-flex border-none align-items-center">
                                <a href={ISSTest || e.fields.file.url}>
                                  {e.fields.title}
                                </a>
                              </li>
                            ) : (
                              <li key={e.fields.file.fileName} className="list-group-item d-flex border-none align-items-center">
                                <a href={e.fields.file.url}>
                                  {e.fields.title}
                                </a>
                              </li>
                            )
                          ))}

                          {/* {product.pdfData.length > 3 && (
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
                          )} */}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Description Section */}
          <section className="container mt-lg-4 mt-xl-5">
            <div className="row product-mega-wrapper">
              <div className="col-xl-7 col-lg-8 col-md-7 order-1 mb-5 content-mega-wrapper">
                <h2 ref={sectionRefs["Description"]} className="h3 pb-md-2 pb-lg-3 heading-orange">Description</h2>
                <div className="prose prose-slate" dangerouslySetInnerHTML={{ __html: md.render(product.productDescription) }}></div>
              </div>
            </div>
          </section>

          {/* Product Details, Trading Information, and Product Risks */}
          <div className="pb-4">
            <div className="container">
              <h2 ref={sectionRefs[SECTIONS.PRODUCT_DETAILS]} className="h3 pt-5 pb-md-3 heading-orange">Product Details</h2>
              <Grid productdetails={product} Productdata={data} />
            </div>

            <div className="container">
              <h2 ref={sectionRefs[SECTIONS.TRADING_INFORMATION]} className="h3 pt-5 pb-md-3 pb-lg-4 mb-md-4 heading-orange">Trading Information</h2>
              <FAQSection productData={product} />
            </div>

            <div className="container">
              <h2 ref={sectionRefs[SECTIONS.PRODUCT_RISKS]} className="h3 pt-5 pb-md-3 pb-lg-4 mb-md-4 heading-orange">Product Notice & Key Risks</h2>
              <div className="prose prose-slate" dangerouslySetInnerHTML={{ __html: md.render(product.productNotice) }}></div>
            </div>
          </div>

          {/* Partners Section */}
          <div className="py-4 bg-gray">
            <div className="container pt-3 greyscale-partners flex-images">
              <div className="partner-image">
                <img className="images_Product2" src="/assets/partners/apex-logo.png" alt="partner" />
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

          {/* Contact and Research Section */}
          <div className="pb-4 mb-8">
            <div className="container pt-3">
              <h2 className="h3 pt-5 pb-md-3 pb-lg-4 mb-md-4 heading-orange">Contact</h2>
              <div className="flext w-full">
                {product?.contact?.data.map((e, index) => (
                  <div key={index} className="flex">
                    <div className="flex gap-1 mb-2">
                      <p className="bold-text">{e.label}:</p>
                      <p className="flex">{e.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="research-cards">
                {product?.productResearchSpecifics?.map((research, index) => (
                  <Link href="/research" passHref key={index}>
                    <a className="mt-2 d-block">
                      <div className="card overflow-hidden">
                        <div className="row g-0">
                          {research.fields.researchImage ? (
                            <div className="col-sm-4 bg-repeat-0 bg-size-cover" style={{ backgroundPosition: "center", backgroundImage: `url(https:${research.fields.researchImage.fields.file.url || ""})`, minHeight: `12rem` }}></div>
                          ) : (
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
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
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

export async function getStaticPaths() {
  const response = await fetchContent({
    components: ["productsEtp"],
  });
  const getContent = (type) => response.find((item) => item.type === type);
  const content = getContent("productsEtp");
  const regions = getRegions();

  const paths = regions
    .flatMap((region) =>
      content.data.items.map((item) => ({
        params: { region, id: item.fields.productIdName }
      }))
    );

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

  // Fix for docs
  content.data.items = content.data.items.map((item) => {
    const documentation = item.fields.productDocumentation;
    delete item.fields.productDocumentation;
    return { ...item, documentation };
  });

  const product = content.data.items.find((item) => item.fields.productIdName === params.id) || {};

  return {
    props: {
      product: product.fields,
      documentation: product.documentation,
      socialContent,
    },
    revalidate: 300,
  };
}
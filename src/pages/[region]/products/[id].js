/* eslint-disable @next/next/no-img-element */
import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { fetchContent } from "@lib/contenful";
import { getRegions } from "@utils/regions";
import { useAtom } from "jotai";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState, useRef, useMemo } from "react";
import FAQSection from "@components/TradingDropdown";
import Grid from "@components/grid";
import { consentAtom, flagAtom, consentExtraAtom, excludeRegion, regionAtom, uriAction } from "@utils/atom";
import { regionToURI } from "@utils/regionToURI";

const md = require("markdown-it")({
  html: true,
});

const SECTIONS = {
  OVERVIEW: 'Overview',
  DESCRIPTION: 'Description',
  PRODUCT_DETAILS: 'Product Details',
  TRADING_INFORMATION: 'Trading Information',
  PRODUCT_RISKS: 'Product Risks',
  DISCLAIMER: 'Disclaimer',
};

// Helper function to map URL regions to full region names
const getRegionFromPath = (router) => {
  const { region } = router.query;
  // Map URL regions to full region names
  const regionMap = {
    'lu': 'Luxembourg',
    'it': 'Italy',
    'fr': 'France',
    'de': 'Germany',
    'at': 'Austria',
    'li': 'Liechtenstein',
  };

  return regionMap[region] || region;
};

export default function Product({ product, socialContent }) {
  // HELPER FUNCTIONS FIRST (before any hooks that use them)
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

  const shouldUseCountrySpecificKID = (region) => {
    const supportedCountries = ['Italy', 'France', 'Germany', 'Austria', "Liechtenstein"];
    return supportedCountries.includes(region);
  };

  function insertPipeBetweenTokens(text) {
    return text.replace(/(\w+)[\s-]+(\w+)/g, '$1 | $2');
  }

  // ALL STATE AND ATOMS FIRST
  const [region, setRegion] = useAtom(regionAtom);
  const [show, setShow] = useAtom(consentAtom);
  const [extra, setExtra] = useAtom(consentExtraAtom);
  const [excluded, setExcluded] = useAtom(excludeRegion);
  const [uri, setUri] = useAtom(uriAction);
  const [flag, setFlag] = useAtom(flagAtom);
  const router = useRouter();
  const [currentSection, setCurrentSection] = useState('Overview');
  const [showTopBar, setShowTopBar] = useState(false);
  const [data, setData] = useState(null);
  const [kiidPdfUrl, setKiidPdfUrl] = useState('');
  const [factsheetPdfUrl, setFactsheetPdfUrl] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  // ALL REFS
  const sectionRefs = {
    OVERVIEW: useRef(null),
    DESCRIPTION: useRef(null),
    PRODUCT_DETAILS: useRef(null),
    TRADING_INFORMATION: useRef(null),
    PRODUCT_RISKS: useRef(null),
    DISCLAIMER: useRef(null),
  };

  // ALL COMPUTED VALUES AND MEMOS MUST BE HERE BEFORE ANY EFFECTS
  const filteredPdfData = useMemo(() => {
    if (!product?.pdfData) return [];
    return product.pdfData.filter(
      (item) => !["IT", "FR", "DE", "ITS", "FRS", "DES"].includes(item.fields.description)
    );
  }, [product?.pdfData]);

  const KID_IT = useMemo(() => {
    if (!product?.pdfData) return [];
    return product.pdfData.filter((item) => ["IT"].includes(item.fields.description));
  }, [product?.pdfData]);

  const KID_FR = useMemo(() => {
    if (!product?.pdfData) return [];
    return product.pdfData.filter((item) => ["FR"].includes(item.fields.description));
  }, [product?.pdfData]);

  const KID_DE = useMemo(() => {
    if (!product?.pdfData) return [];
    return product.pdfData.filter((item) => ["DE"].includes(item.fields.description));
  }, [product?.pdfData]);

  const Iss_IT = useMemo(() => {
    if (!product?.pdfData) return [];
    return product.pdfData.filter((item) => ["ITS"].includes(item.fields.description));
  }, [product?.pdfData]);

  const Iss_FR = useMemo(() => {
    if (!product?.pdfData) return [];
    return product.pdfData.filter((item) => ["FRS"].includes(item.fields.description));
  }, [product?.pdfData]);

  const Iss_DE = useMemo(() => {
    if (!product?.pdfData) return [];
    return product.pdfData.filter((item) => ["DES"].includes(item.fields.description));
  }, [product?.pdfData]);

  // Computed values that depend on router/region
  const currentRegion = region || getRegionFromPath(router);
  const currentRegionForConsent = region || getRegionFromPath(router);
  const authenticatedCountries = ['Italy', 'France', 'Germany', 'Austria', 'Liechtenstein', 'Luxembourg'];
  const isAuthenticatedCountry = authenticatedCountries.includes(currentRegionForConsent);

  const getKidText = useMemo(() => {
    return (region) => {
      // For supported countries, use the API-fetched PDF URL
      const supportedCountries = ['Italy', 'France', 'Germany', 'Austria', "Liechtenstein"];
      if (supportedCountries.includes(region) && kiidPdfUrl) {
        return kiidPdfUrl;
      }

      // Fallback to static URLs from Contentful
      const kidTextMap = {
        'Italy': KID_IT[0]?.fields?.file?.url,
        'France': KID_FR[0]?.fields?.file?.url,
        'Germany': KID_DE[0]?.fields?.file?.url,
        'Liechtenstein': KID_DE[0]?.fields?.file?.url,
        'Austria': KID_DE[0]?.fields?.file?.url,
      };
      return kidTextMap[region] || kiidPdfUrl;
    };
  }, [KID_IT, KID_FR, KID_DE, kiidPdfUrl]);

  const getIssText = useMemo(() => {
    return (region) => {
      const IssTextMap = {
        'Italy': Iss_IT[0]?.fields?.file?.url,
        'France': Iss_FR[0]?.fields?.file?.url,
        'Germany': Iss_DE[0]?.fields?.file?.url,
        'Austria': Iss_DE[0]?.fields?.file?.url,
        'Liechtenstein': Iss_DE[0]?.fields?.file?.url,
      };
      return IssTextMap[region];
    };
  }, [Iss_IT, Iss_FR, Iss_DE]);

  const updatedData = useMemo(() => {
    if (!product?.etpDashboardData?.data) return [];

    return product.etpDashboardData.data.map((item) => {
      if (item.title === "Yield") {
        const decimal = data?.yield;
        const percentage = (decimal * 100).toFixed(2);

        return {
          ...item,
          number: percentage === "0.00" ? item.number : `${formatNumber(percentage)} %` || item.number,
        };
      }

      if (item.title === "YTD Performance") {
        const ytdValue = data?.performanceCustomPeriods?.find(item => item.name === "YTD")?.value;
        const percentageYTD = (ytdValue * 100).toFixed(2);
        return {
          ...item,
          number: product.productFurtherDetails === "LI1444931821"
            ? item.number
            : `${formatNumber(percentageYTD)}%`,
        };
      }
      if (item.title === "Total Net Assets") {
        return {
          ...item,
          number:
            data?.aumUsd !== undefined
              ? `$${new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(data.aumUsd)}`
              : item.values,
        };
      }
      if (item.title === "NAV") {
        return {
          ...item,
          number: `$${data?.navUsd}` || item.values,
        };
      }

      return item;
    });
  }, [product?.etpDashboardData?.data, data, product.productFurtherDetails]);

  // Get dynamic KID text based on region
  const kidText = getKidText(currentRegion);
  const ISSTest = getIssText(currentRegion);

  // ALL EFFECTS MUST COME AFTER ALL MEMOS AND COMPUTED VALUES
  // Initialize region from URL if not set in atom
  useEffect(() => {
    const urlRegion = getRegionFromPath(router);
    if (urlRegion && !region) {
      setRegion(urlRegion);
    }
    // Set URI from router query
    if (router.query.region && !uri) {
      setUri(router.query.region);
    }
  }, [router.query, region, setRegion, uri, setUri]);

  useEffect(() => {
    if (router.query.region) {
      const regionCode = router.query.region;
      setFlag(regionCode); // setFlag("it" | "fr" | etc.)

      if (!region) {
        const fullRegion = getRegionFromPath(router);
        setRegion(fullRegion);
      }

      if (!uri) {
        setUri(regionCode);
      }
    }
  }, [router.query, region, setRegion, uri, setUri, setFlag]);

  // Initialize default session storage values if they don't exist
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlRegion = getRegionFromPath(router);

      // Set default values if they don't exist
      if (!sessionStorage.getItem("consentAgreed")) {
        // If it's an authenticated country, automatically set consent to true
        sessionStorage.setItem("consentAgreed", isAuthenticatedCountry ? "true" : "false");
      }

      if (!sessionStorage.getItem("consentInvestor")) {
        sessionStorage.setItem("consentInvestor", "Individual Investor");
      }

      if (!sessionStorage.getItem("consentRegion")) {
        if (urlRegion) {
          sessionStorage.setItem("consentRegion", urlRegion);
        }
      }

      if (!sessionStorage.getItem("originalUrl")) {
        sessionStorage.setItem("originalUrl", window.location.href);
      }
    }
  }, [router, isAuthenticatedCountry]);

  // Fetch PDFs effect
 useEffect(() => {
  const fetchPDFs = async () => {
    // Reset PDF URLs when starting new fetch
    setKiidPdfUrl('');
    setFactsheetPdfUrl('');

    if (!product?.productFurtherDetails) return;

    try {
      const isin = product.productFurtherDetails;
      const currentRegionForApi = region || getRegionFromPath(router);
      const kidUrl = shouldUseCountrySpecificKID(currentRegionForApi)
        ? `/api/kiid?isin=${isin}&country=${currentRegionForApi}`
        : `/api/kiid?isin=${isin}`;

      const [kiidResponse, factsheetResponse] = await Promise.all([
        fetch(kidUrl),
        fetch(`/api/factsheet?isin=${isin}`)
      ]);

      // Better error handling
      if (!kiidResponse.ok) {
        console.error("KIID fetch failed:", kiidResponse.status, kiidResponse.statusText);
      }
      
      if (!factsheetResponse.ok) {
        console.error("Factsheet fetch failed:", factsheetResponse.status, factsheetResponse.statusText);
        return; // Don't proceed if factsheet fails
      }

      // Check content types
      const kiidContentType = kiidResponse.headers.get('content-type');
      const factsheetContentType = factsheetResponse.headers.get('content-type');
      
      console.log("KIID Content-Type:", kiidContentType);
      console.log("Factsheet Content-Type:", factsheetContentType);

      const promises = [];
      
      if (kiidResponse.ok && (kiidContentType?.includes('pdf') || kiidContentType?.includes('octet-stream'))) {
        promises.push(kiidResponse.blob());
      } else {
        promises.push(null);
      }
      
      if (factsheetResponse.ok && (factsheetContentType?.includes('pdf') || factsheetContentType?.includes('octet-stream'))) {
        promises.push(factsheetResponse.blob());
      } else {
        promises.push(null);
      }

      const [kiidBlob, factsheetBlob] = await Promise.all(promises);

      if (kiidBlob) {
        const kiidUrl = URL.createObjectURL(kiidBlob);
        setKiidPdfUrl(kiidUrl);
      }
      
      if (factsheetBlob) {
        const factsheetUrl = URL.createObjectURL(factsheetBlob);
        setFactsheetPdfUrl(factsheetUrl);
      }

    } catch (error) {
      console.error("Error fetching PDFs: ", error);
    }
  };

  fetchPDFs();

  // Cleanup function to revoke URLs
  return () => {
    if (kiidPdfUrl) {
      URL.revokeObjectURL(kiidPdfUrl);
    }
    if (factsheetPdfUrl) {
      URL.revokeObjectURL(factsheetPdfUrl);
    }
  };
}, [product?.productFurtherDetails, region, router]); 

  // Fetch data effect
  useEffect(() => {
    const fetchData = async () => {
      setData(null);

      if (!product?.productFurtherDetails) return;

      try {
        const response = await fetch("/api/proxy");
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        const result = await response.json();
        const isin = product.productFurtherDetails;
        const dataArray = result.fundData;

        const productData = dataArray.find(item => item.isin === isin);

        setData(productData);
      } catch (err) {
        console.error("API fetch error:", err.message);
      }
    };

    fetchData();
  }, [product?.productFurtherDetails]);

  // Scroll position handler
  useEffect(() => {
    const handleScrollPosition = () => {
      const scrollY = window.scrollY;
      let activeSection = currentSection;

      for (const [sectionKey, ref] of Object.entries(sectionRefs)) {
        if (ref.current) {
          const sectionTop = ref.current.offsetTop - window.innerHeight / 4;
          const sectionBottom = sectionTop + ref.current.offsetHeight;

          if (scrollY >= sectionTop && scrollY < sectionBottom) {
            activeSection = SECTIONS[sectionKey];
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

  // Consent handling effect
  useEffect(() => {
    const exitingFunction = () => setShow(false);
    router.events.on("routeChangeComplete", exitingFunction);

    const handleConsent = async () => {
      // Wait for region to be set
      if (!product?.productDomicile || !currentRegionForConsent) return;

      const consentAgreed = sessionStorage.getItem("consentAgreed");
      const investorType = sessionStorage.getItem("consentInvestor") || "Individual Investor";

      // If it's an authenticated country, don't show consent modal
      if (isAuthenticatedCountry) {
        setShow(false);
        setExcluded(null);
        setExtra(null);
        return;
      }

      const correctRegion = product?.productDomicile?.filter((p) => p.fields)?.find((p) => p.fields.regionOrCountryName === currentRegionForConsent);
      const correctInvestorType = product?.productUsers?.find((p) => p.fields.userType === investorType);

      try {
        const contentItems = await fetch(`${process.env.NEXT_PUBLIC_API_URL}loader?needs=productsConsent`);
        const content = await contentItems.json();
        const decline = content.data[0].fields.consentProductDecline;
        localStorage.setItem("consent-legal", content.data[0].fields.productsLegalNotice);

        const restrictedRegions = [
          "United Kingdom", "Other Country", "United States", "Canada", "European Union",
          "Sweden", "Spain", "Slovenia", "Slovakia", "Portugal", "Poland", "Greece",
          "Finland", "Estonia"
        ];

        const shouldShowModal = (
          (investorType === "Individual Investor" && restrictedRegions.includes(currentRegionForConsent)) ||
          (investorType === "Institutional Investor" && restrictedRegions.includes(currentRegionForConsent)) ||
          (investorType === "Other" && restrictedRegions.includes(currentRegionForConsent))
        );

        if (shouldShowModal) {
          // Only show modal if consent hasn't been agreed to yet
          if (consentAgreed !== "true") {
            setShow(true);
            document.body.classList.add("has-modal-open");
          }

          if (!correctRegion || !correctInvestorType) {
            setExcluded(currentRegionForConsent || investorType);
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

    // Add a small delay to ensure region is set
    const timer = setTimeout(() => {
      handleConsent();
    }, 100);

    return () => {
      router.events.off("routeChangeComplete", exitingFunction);
      clearTimeout(timer);
    };
  }, [product?.productDomicile, product?.productUsers, region, router, setExcluded, setExtra, setShow, currentRegionForConsent, isAuthenticatedCountry]);

  const handleScroll = (sectionKey) => {
    const element = sectionRefs[sectionKey]?.current;
    if (element) {
      const offset = 90;
      const top = element.offsetTop - offset;
      window.scrollTo({
        top: top,
        behavior: "smooth",
      });
      setCurrentSection(SECTIONS[sectionKey]);
    }
  };

  const getContent = (type) => [socialContent].find((item) => item.type === type);

  // EARLY RETURN ONLY AFTER ALL HOOKS
  if (!currentRegion) {
    return (
      <Layout darkModeFooter={true} socials={getContent("socialMedia")}>
        <div className="container mt-5 pt-5">
          <div className="text-center">Loading...</div>
        </div>
      </Layout>
    );
  }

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
            <p className="cool-heading margin-none">{insertPipeBetweenTokens(product.productIdName)}</p>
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
                    onClick={() => handleScroll(key)}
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
          <div ref={sectionRefs.OVERVIEW} className="pt-5">
            <div className="container pt-3">
              <div className="position-relative px-3">
                <div className="mt-3">
                  <div className="row" style={{ marginTop: 10 }}>
                    <div className="col-md-8 col-12">
                      <div className="d-flex flex-data" style={{ justifyContent: "space-between" }}>
                        <div className="d-flex mb-1 flex-data flex-row">
                          <div style={{ width: "100px", height: "110px" }}>
                            <img
                              src={product.productLogo?.fields?.file?.url}
                              alt=""
                              style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "contain"
                              }}
                            />
                          </div>

                          <div className="d-flex flex-column ms-3 mt-4">
                            <h5 className="mx-2">
                              {product.productName}
                            </h5>
                            <div className="mx-2">
                              {product.productTagline}
                            </div>
                          </div>
                        </div>
                        <div className="d-flex mb-1 mx-3 flex-row">
                          <div className="d-flex center flex-column mt-4">
                            <h2 className="badge dark-mode fc-black fw-bold fs-xl mb-2" style={{ width: "135px", background: "#f99172" }}>
                              {product.productTicker}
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
                                      {data?.navUsd !== undefined
                                        ? `as of ${(() => {
                                          const yesterday = new Date();
                                          yesterday.setDate(yesterday.getDate() - 1);
                                          return yesterday.toLocaleDateString('en-GB', {
                                            day: 'numeric',
                                            month: 'short',
                                            year: 'numeric'
                                          });
                                        })()}`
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
                          {product.pdfData?.slice(2, 3).map((e) => (
                            <li key={e.fields.file.fileName} className="list-group-item d-flex border-none align-items-center">
                              <a href={e.fields.file.url} download={`finalTerms.pdf`}>
                                {e.fields.title}
                              </a>
                            </li>
                          ))}
                          {filteredPdfData.slice(3).map((e) => (
                            e.fields.description === "ISSEN" ? (
                              (product.productFurtherDetails === "LI1444931821" && !isAuthenticatedCountry) ?
                                (
                                  ""
                                )
                                : <li key={e.fields.file.fileName} className="list-group-item d-flex border-none align-items-center">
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
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Description Section */}
          <section className="container mt-lg-4 mt-xl-5" ref={sectionRefs.DESCRIPTION} >
            <div className="row product-mega-wrapper">
              <div className="col-xl-7 col-lg-8 col-md-7 order-1 mb-5 content-mega-wrapper">
                <h2 className="h3 pb-md-2 pb-lg-3 heading-orange">Description</h2>
                <div className="prose prose-slate" dangerouslySetInnerHTML={{ __html: md.render(product.productDescription || '') }}></div>
              </div>
            </div>
          </section>
          <div className="pb-4">
            <div className="container">
              <h2 ref={sectionRefs.PRODUCT_DETAILS} className="h3 pt-5 pb-md-3 heading-orange">Product Details</h2>
              <Grid productdetails={product} Productdata={data} />
            </div>

            <div className="container">
              <h2 ref={sectionRefs.TRADING_INFORMATION} className="h3 pt-5 pb-md-3 pb-lg-4 mb-md-4 heading-orange">Trading Information</h2>
              <FAQSection productData={product} />
            </div>

            <div className="container">
              <h2 ref={sectionRefs.PRODUCT_RISKS} className="h3 pt-5 pb-md-3 pb-lg-4 mb-md-4 heading-orange">Product Notice & Key Risks</h2>
              <div className="prose prose-slate" dangerouslySetInnerHTML={{ __html: md.render(product.productNotice || '') }}></div>
            </div>
          </div>
          {product.productPartners &&
            <div className="py-4 bg-gray">
              <div className="container pt-3 greyscale-partners flex-images">
                <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
                  {product.productPartners.map((partner, index) => (
                    <div key={index} style={{ width: "230px", height: "100px", display: "flex", alignItems: "center", justifyContent: "center", }}>
                      <img
                        src={`https:${partner.fields.file.url}`}
                        alt={"Partner Logo"}
                        style={{ width: "100%", height: "100%", objectFit: "contain" }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          }
          {/* Contact and Research Section */}
          <div className="pb-4 mb-8">
            <div className="container pt-3">
              <h2 className="h3 pt-5 pb-md-3 pb-lg-4 mb-md-4 heading-orange">Contact</h2>
              <div className="flext w-full">
                {product?.contact?.data?.map((e, index) => (
                  <div key={index} className="flex">
                    <div className="flex gap-1 mb-2">
                      <p className="bold-text">{e.label}:</p>
                      <p className="flex">{e.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {
            product.productDisclaimer ?
              <footer ref={sectionRefs.DISCLAIMER} className="footer pb-4 pt-5 bg-secondary product-footer">
                <div className="container">
                  <h2 className="h3 pt-5 pb-md-3 pb-lg-4 mb-md-4 heading-orange">Disclaimer</h2>
                  <div className="row">
                    <div className="prose prose-slate" style={{ fontSize: "16px" }} dangerouslySetInnerHTML={{ __html: md.render(product.productDisclaimer || '') }}></div>
                  </div>
                </div>
              </footer> : ""
          }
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

  // Fix for docs
  content.data.items = content.data.items.map((item) => {
    const documentation = item.fields.productDocumentation;
    delete item.fields.productDocumentation;
    return { ...item, documentation };
  });

  const product = content.data.items.find((item) => item.fields.productIdName === params.id) || {};

  return {
    props: {
      product: product.fields || {},
      documentation: product.documentation || null,
      socialContent: socialContent || null,
    },
    revalidate: 300,
  };
}

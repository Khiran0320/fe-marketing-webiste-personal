import Layout from "@components/layout";
import { fetchContent } from "@lib/contenful";
import { getRegions } from "@utils/regions";

const md = require("markdown-it")({
  html: true,
});

import { consentAtom, consentExtraAtom, regionAtom, uriAction } from "@utils/atom";
import { regionToURI } from "@utils/regionToURI";
import { useAtom } from "jotai";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
const bitcoinData = [
  {
    "label": "EXCHANGE TICKER",
    "values": "YBTC"
  },
  {
    "label": "ISIN",
    "values": "LI1444931821"
  },
  {
    "label": "WKN",
    "values": "ABC"
  },
  {
    "label": "BLOOMBERG",
    "values": "YBTC:AV"
  },
  {
    "label": "TRADING CURRENCY",
    "values": "EUR"
  }
];
const data22 = {
  sectionBImages: [
    {
      fields: {
        file: {
          url: "/assets/partners/apex-logo.png",
        },
      },
    },
    {
      fields: {
        file: {
          url: "/assets/partners/copper.png",
        },
      },
    },
    {
      fields: {
        file: {
          url: "/assets/partners/market.png",
        },
      },
    },
    {
      fields: {
        file: {
          url: "/assets/partners/psa.png",
        },
      },
    },
    {
      fields: {
        file: {
          url: "/assets/partners/virtue.png",
        },
      },
    },
  ],
};

export default function Products({ data, socialContent, regionsAndCountries }) {
  const [region, setRegion] = useAtom(regionAtom);
  const [show, setShow] = useAtom(consentAtom);
  const [uri, setUri] = useAtom(uriAction);
  const [extra, setExtra] = useAtom(consentExtraAtom);
  const [warning, setWarning] = useState("");
  const investorType = sessionStorage.getItem("consentInvestor");
  const getContent = (type) => [socialContent].find((item) => item.type === type);
  const [products, setProducts] = useState([]);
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
    let decline;
    const loadContent = async () => {
      const contentItems = await fetch(`${process.env.NEXT_PUBLIC_API_URL}loader?needs=productsConsent`);
      const content = await contentItems.json();
      decline = content.data[0].fields.consentProductDecline;
      localStorage.setItem("consent-legal", content.data[0].fields.productsLegalNotice);

      setUri(regionToURI(region));
      // const hasCorrectConsentValues = data.productsList.filter((product) => {
      //   return product.fields.productDomicile.filter((r) => p.fields).find((p) => p.fields.regionOrCountryName === region) && product.fields.productUsers.find((p) => p.fields.userType === investorType);
      // });

      // if (hasCorrectConsentValues.length === 0) {
      //   setExtra(decline);
      //   setShow(true);
      //   document.body.classList.add("has-modal-open");
      // }

      if (region === "United Kingdom") {
        regionsAndCountries.data.items.map((item) => {
          if (item.fields.regionOrCountryName === "United Kingdom") {
            setWarning(item.fields.regionOrCountryProductWarning);
          }
        });
      }
    };

    loadContent();
  }, [data, investorType, region, setExtra, setShow, setUri]);

  const checkConsent = (path) => {
    if (path === "") {
      router.push(`/${uri}/products`);
    } else {
      router.push(`/${uri}/products/${path}`);
    }
  };

  return (
    <Layout darkModeFooter={true} socials={getContent("socialMedia")}>
      <div className="position-relative pt-5" style={{ marginTop: "3em" }}>
        <div className="p-2" style={{ background: "#f99172", color: "black", fontSize: "0.8em", fontWeight: "bold" }}>
          <div className="container text-justify">This is a product that is not simple and that can be difficult to understand and therefore is available only to professional investors. Prospective investors should read the prospectus available on the Website to fully understand the potential risks and rewards of deciding to invest in the securities before making any investment decision. Approval of the prospectus by the Financial Market Authority should not be construed as an endorsement of the securities offered.</div>
        </div>
        <section className="pb-5 hero-prod">
          <div className="rowss row align-items-center justify-content-center pt-5" style={{ minHeight: "500px" }}>
            <div className="col-md-6 order-md-1 mx-5 text-center text-md-start mb-3 mb-sm-0">
              <h1 className="mb-4 text-center white">{data.productsGeneralHeading}</h1>
              <p className="fs-xl p_color text-center d-md-none d-lg-block pb-2 pb-md-4 mb-lg-3">
                {data.productsGeneralDescription.content[0].content[0].value}
              </p>
              <div className="center">
                <button
                  onClick={() => {
                    document
                      .getElementById("target-section")
                      .scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                  className="radius_border_none btn btn-primary shadow-primary btn-lg"
                >
                  Explore our products
                </button>
              </div>

            </div>
          </div>
        </section>

        <section className="py-5" id="target-section">
          <div className="width-auto-max">
            <div className="ETNSECtion_2_container  ">
              <div>
                {products.map((product, index) => {
                    return (
                      <h2 key={index} onClick={() => checkConsent(product.id)} className="h2 pointer  pt-2 pt-md-3 mb-2 mb-lg-3">
                        {data.sectionBTitle}
                      </h2>
                    );
                  })}

                <p className="fs-xl p_color t d-md-none d-lg-block pb-2 pb-md-4 mb-lg-3">{data.sectionBDescription
                }</p>
              </div>
              <div className="flex-data-button">
                <button type="submit" className="btn btn-primary btn-lg ">
                  {products.map((product, index) => {
                      return (
                        <div key={index} className="pointer" onClick={() => checkConsent('ADA ETN')}>
                          KNOW MORE
                        </div>
                      );
                    })}

                </button>
              </div>
            </div>
          </div>
          <div className="flex center">
            <div className="container_border">
              <div className="partners_container">
                <div className="img_logo">
                  <img src={data.sectionBLogo.fields.file.url}></img>
                </div>
                <div className="Product_data">
                  {data.sectionBData.data.map((e, index) =>
                    <div key={index} className="product_details">
                      <p className="label">
                        {e.label}
                      </p>
                      <p className="value">
                        {e.values}
                      </p>
                    </div>
                  )}
                </div>
                <div className="Product_partners" style={{ borderLeft: '1px solid #bdbdbd', paddingBottom: "30px" }}>
                  <p className="text-center m-0  bold-text">
                    Partners
                  </p>
                  <div className="partner_images">
                    {data.sectionBImages.map((e) => (
                      <div key={e.fields.file.url} className="P_img">
                        <img className="image" src={e.fields.file.url} alt="" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-5  " id="">
          <div className="width-auto-max">
            <div className="ETNSECtion_2_container  ">
              <div>
                {
                  products.map((product, index) => {
                    return (
                      <h2 key={index} onClick={() => checkConsent('YBTC-ETP')} className="h2 pointer  pt-2 pt-md-3 mb-2 mb-lg-3">
                        Fineqia BTC Yield ETP
                      </h2>
                    );
                  })}
                <p className="fs-xl p_color t d-md-none d-lg-block pb-2 pb-md-4 mb-lg-3">Aims to generate yield excess of staking-only BTC products.</p>
              </div>
              <div className="flex-data-button">
                <button type="submit" className="btn btn-primary btn-lg ">
                  {
                    products.map((product, index) => {
                      return (
                        <div key={index} className="pointer" onClick={() => checkConsent('YBTC-ETP')}>
                          KNOW MORE
                        </div>
                      );
                    })}

                </button>
              </div>
            </div>
          </div>
          <div className="flex center">
            <div className="container_border" style={{ paddingBottom: "30px" }}>
              <div className="partners_container">
                <div className="img_logo">
                  <img src='/assets/direct/btn.png' style={{ transform: 'rotate(-12.98deg)' }}></img>
                </div>
                <div className="Product_data">
                  {bitcoinData?.map((e, index) =>
                    <div key={index} className="product_details">
                      <p className="label">
                        {e.label}
                      </p>
                      <p className="value">
                        {e.values}
                      </p>
                    </div>
                  )}
                </div>
                <div className="Product_partners" style={{ borderLeft: '1px solid #bdbdbd', paddingBottom: "10px" }}>
                  <p className="text-center m-0 bold-text">Partners</p>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      width: "100%",
                      justifyContent: "center",
                      alignItems: "center",
                      marginTop: "2em",
                      gap: "1rem",
                    }}
                  >
                    {data22.sectionBImages.map((e) => (
                      <div
                        key={e.fields.file.url}
                        style={{
                          width: "150px",
                          height: "50px",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          overflow: "hidden",
                        }}
                      >
                        <img
                          src={e.fields.file.url}
                          alt=""
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "contain",
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>


        <footer className="footer pb-4 pt-5 bg-secondary">
          <div className="container">
            <div className="row">
              <div className="prose prose-slate" dangerouslySetInnerHTML={{ __html: md?.render(warning || data?.productsGeneralDisclaimer) }}></div>
            </div>
          </div>
        </footer>
      </div>
    </Layout>
  );
}

export async function getStaticPaths() {
  const regions = getRegions();

  let pathsWithRegions = regions.map((region) => ({ params: { region: region } })).flat();
  const paths = pathsWithRegions;
  return {
    paths,
    fallback: false,
  };
}

export const getStaticProps = async () => {
  let response = await fetchContent({
    components: ["productsHome", "socialMedia", "regionsAndCountries"],
  });
  const getContent = (type) => response.find((item) => item.type === type);
  const content = getContent("productsHome");

  const socialContent = getContent("socialMedia");

  const regionsAndCountries = getContent("regionsAndCountries");

  const data = content.data.items[0].fields;

  return {

    props: { data, socialContent, regionsAndCountries },

    revalidate: 300,

  };
};





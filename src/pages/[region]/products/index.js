/* eslint-disable @next/next/no-img-element */
import Layout from "@components/layout";
import { fetchContent } from "@lib/contenful";
import { getRegions } from "@utils/regions";
import Link from "next/link";
const md = require("markdown-it")({
  html: true,
});

import { consentAtom, consentExtraAtom, regionAtom, uriAction } from "@utils/atom";
import { regionToURI } from "@utils/regionToURI";
import { useAtom } from "jotai";
import { useEffect } from "react";

export default function Products({ data }) {
  const [region, setRegion] = useAtom(regionAtom);
  const [show, setShow] = useAtom(consentAtom);
  const [uri, setUri] = useAtom(uriAction);
  const [extra, setExtra] = useAtom(consentExtraAtom);
  const investorType = sessionStorage.getItem("consentInvestor");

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
    };

    loadContent();
  }, [data.productsList, investorType, region, setExtra, setShow, setUri]);

  return (
    <Layout darkModeFooter={true}>
      <div className="position-relative pt-5" style={{ marginTop: "3em" }}>
        <section className="pb-5 hero-prod">
          <div className="row align-items-center justify-content-center pt-5" style={{ minHeight: "500px" }}>
            <div className="col-md-6 order-md-1 mx-5 text-center text-md-start mb-3 mb-sm-0">
              <h1 className="mb-4  white">{data?.productsGeneralHeading}</h1>
              <p className="fs-xl d-md-none d-lg-block pb-2 pb-md-4 mb-lg-3">{data?.productsGeneralDescription.content[0].content[0].value}</p>
              <a href="#" className="btn btn-primary shadow-primary btn-lg">
                Explore our products
              </a>
            </div>
          </div>
        </section>

        <section className="py-5  bg-secondary">
          <h2 className="h1 text-center pt-2 pt-md-3 pb-4 mb-2 mb-lg-3">{data?.productsHeading}</h2>
          <div className="products-intro">
            {data &&
              data.productsList
                // .filter((p) => p.fields && p.fields.productDomicile.filter((r) => p.fields).find((p) => p.fields.regionOrCountryName === region) && p.fields.productUsers.find((p) => p.fields.userType === investorType))
                .map((product, index) => {
                  return (
                    <div className="swiper-slide" key={index}>
                      <Link href={`/${uri}/products/${product.fields.productIdName}`} passHref>
                        <a>
                          <div className="card-meta">
                            <span className="text-muted">
                              <table>
                                <tbody>
                                  {Object.entries(product.fields.productAdvertisementKeyDetails).map((entry, i) => {
                                    return (
                                      <tr key={i}>
                                        <td>{entry[0]}</td>
                                        <td>{entry[1]}</td>
                                      </tr>
                                    );
                                  })}
                                </tbody>
                              </table>
                            </span>
                          </div>
                          <div className="card card-portfolio">
                            <div className="card-ig" style={{ margin: "0 auto" }}>
                              <img src={`https:${product.fields.productLogo.fields.file.url}`} width="80" height="80" alt="Image" />
                            </div>
                            <div className="card-body">
                              <p className="fw-bold mb-2">{product.fields.productName}</p>
                              <small className="d-block mb-3">{product.fields.productTagline}</small>
                            </div>
                          </div>
                        </a>
                      </Link>
                    </div>
                  );
                })}
          </div>
        </section>

        <section className="pb-5 mt-2 mt-md-4 mt-lg-5 mb-xl-2">
          <h2 className="h1 text-center pt-2 pt-md-3 pb-4 mb-2 mb-lg-3">Products Partners</h2>
          <div className="partners">
            {data &&
              data.productGeneralPartners.map((partner, index) => {
                return (
                  <div className="single-partner" key={index}>
                    <img src={`https:${partner.fields.file.url}`} alt={partner.fields.title} />
                  </div>
                );
              })}
          </div>
        </section>

        <footer className="footer pb-4 pt-5 bg-secondary">
          <div className="container">
            <div className="row">
              <div className="prose prose-slate" dangerouslySetInnerHTML={{ __html: md.render(data.productsGeneralDisclaimer || "") }}></div>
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
  let content = await fetchContent({
    components: ["productsHome"],
  });
  const getContent = (type) => content.find((item) => item.type === type);
  content = getContent("productsHome");

  const data = content.data.items[0].fields;
  await Promise.all(
    data.productsList.map((p) => p.fields)
    // .map(async (element) => {
    //   if (element) {
    //     const elementRegion = await fetchEntry(element.productDomicile[0].sys.id);
    //     if (elementRegion) element.region = elementRegion.fields ? elementRegion.fields.regionOrCountryName : null;
    //   }
    // })
  );
  return {
    props: { data },
    revalidate: 300,
  };
};

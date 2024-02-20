import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { fetchContent } from "@lib/contenful";
import { getRegions } from "@utils/regions";
import { useEffect, useState } from "react";
const md = require("markdown-it")({
  html: true,
});

import { useCallback } from "react";
import Particles from "react-particles";
import { loadSlim } from "tsparticles-slim";

import { consentAtom, consentExtraAtom, excludeRegion, regionAtom } from "@utils/atom";
import { useAtom } from "jotai";
import { useRouter } from "next/router";

export default function Documents({ categories, documents, socialContent }) {
  const [region, setRegion] = useAtom(regionAtom);
  const [show, setShow] = useAtom(consentAtom);
  const [extra, setExtra] = useAtom(consentExtraAtom);
  const [excluded, setExcluded] = useAtom(excludeRegion);
  const [pickedDocuments, setPickedDocuments] = useState(documents.filter((doc) => doc.category === categories[0]));
  const [category, setCategory] = useState(categories[0]);
  const router = useRouter();
  categories = categories.sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
  const getContent = (type) => [socialContent].find((item) => item.type === type);

  const pickDocuments = (filterCategory) => {
    const picked = documents.filter((doc) => doc.category === filterCategory);
    setCategory(filterCategory);
    setPickedDocuments(picked);
  };

  function categoryHasDocumentsInRegion(categories, documents) {
    const investorType = sessionStorage.getItem("consentInvestor");
    const documentsWithoutRegion = documents.filter((doc) => {
      return doc.region.length !== 0;
    });

    const categoriesWithRegionsAndInvestor = documentsWithoutRegion.filter((doc) => {
      return categories.includes(doc.category) && doc.region.includes(region) && doc.investor.includes(investorType);
    });
    return categoriesWithRegionsAndInvestor.map((cat) => cat.category);
  }

  const filteredCategories = [...new Set(categoryHasDocumentsInRegion(categories, documents).sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase())))];

  useEffect(() => {
    const exitingFunction = () => setShow(false);
    router.events.on("routeChangeComplete", exitingFunction);

    let decline = "";
    const consentAgreed = sessionStorage.getItem("consentAgreed");
    const investorType = sessionStorage.getItem("consentInvestor");

    const loadContent = async () => {
      const hasSubdomainProd = window.location.hostname === "www.fineqia.com";
      const contentItems = await fetch(`${hasSubdomainProd ? `https://www.fineqia.com/api/` : process.env.NEXT_PUBLIC_API_URL}loader?needs=productsConsent`);
      const content = await contentItems.json();
      decline = content.data[0].fields.consentProductDecline;
      localStorage.setItem("consent-legal", content.data[0].fields.productsLegalNotice);

      if (consentAgreed === null && filteredCategories.length != 0) {
        setShow(true);
        document.body.classList.add("has-modal-open");
      } else {
        if (consentAgreed === null && filteredCategories.length === 0) {
          setShow(true);
          setExcluded(region);
          setExtra(decline);
          document.body.classList.add("has-modal-open");
        } else {
          setExcluded(null);
          setExtra(null);
        }
      }
    };
    loadContent();
  }, [categories, documents, filteredCategories.length, region, router.events, setExcluded, setExtra, setShow]);

  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <Layout darkModeFooter={true} socials={getContent("socialMedia")} className="position-relative">
      <div className={`position-relative pt-5 has-blur ${show ? "has-blur" : "no-blur"}`}>
        <div className="position-relative  pt-5">
          <div className="heading position-relative" style={{ background: "black" }}>
            <Particles id="tsparticles" url="/assets/particlesjs-config.json" init={particlesInit} />
            <div className="overlay"></div>
            <div className="container position-relative">
              <div className="pt-3 dark-mode">
                <Breadcrumb />
              </div>
              <h1 className="pb-3 pb-lg-4">Documents</h1>
            </div>
          </div>
          <div className="container my-5 px-0 row mx-auto docs-wrapper">
            <aside className="py-3 pe-5 col-lg-3 col-md-4 border-end">
              <div className="position-sticky top-0">
                <ul className="list-unstyled w-auto mb-0 py-3 doc-cat-list">
                  {!!filteredCategories &&
                    filteredCategories.map((category, index) => {
                      return (
                        <li className="py-3 d-flex px-5 doc-cat" key={index} onClick={() => pickDocuments(category)}>
                          <span>{category}</span> <i className="bx bx-chevron-right"></i>
                        </li>
                      );
                    })}
                </ul>
              </div>
            </aside>
            <div className="col-md-8 col-lg-9 px-5 doc-contents">
              <h2 className="h2">{category}</h2>
              <ul className="list-unstyled w-auto mb-0">
                {pickedDocuments &&
                  pickedDocuments
                    .filter((j) => j.region.includes(region))
                    .map((doc, index) => {
                      return doc.file ? (
                        doc.file.map((f, i) => {
                          return (
                            <li key={i} className="my-3">
                              <div className="card overflow-hidden">
                                <div className="row g-0">
                                  <div className="col-sm-12">
                                    <div className="card-body row">
                                      <div className="d-flex">
                                        <div>
                                          <h5 className="card-title d-flex align-items-center mb-0">{doc.name}</h5>
                                          <small className="fs-sm d-block pt-2">{f.fields.title}</small>
                                        </div>
                                        <div className="d-flex row ms-auto g-2 col-2">
                                          <a className="btn btn-secondary d-flex lead ms-auto" href={`https:${f.fields.file.url}`} download={true} target="_blank" rel="noreferrer">
                                            Download <i className="bx bx-cloud-download lead ms-2"></i>
                                          </a>
                                        </div>
                                        {doc.link && (
                                          <a className="btn btn-secondary d-flex lead ms-auto" href={doc.link} target="_blank" rel="noreferrer">
                                            Learn More <i className="bx bx-link lead ms-2"></i>
                                          </a>
                                        )}
                                      </div>
                                    </div>

                                    <div className="card-footer">
                                      {doc.description && <div className="card-text fs-sm" dangerouslySetInnerHTML={{ __html: md.render(doc.description) }}></div>}
                                      {doc.published && <strong>Published: {doc.published}</strong>}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </li>
                          );
                        })
                      ) : (
                        <li key={index} className="my-3">
                          <div className="card overflow-hidden">
                            <div className="row g-0">
                              <div className="col-sm-12">
                                <div className="card-body row">
                                  <div className="d-flex">
                                    <h5 className="card-title d-flex align-items-center mb-0">{doc.name}</h5>
                                    <div className="d-flex row ms-auto g-2 col-2"></div>
                                    {doc.link && (
                                      <a className="btn btn-secondary d-flex lead ms-auto" href={doc.link} target="_blank" rel="noreferrer">
                                        Learn More <i className="bx bx-link lead ms-2"></i>
                                      </a>
                                    )}
                                  </div>
                                </div>

                                <div className="card-footer">
                                  {doc.description && <div className="card-text fs-sm" dangerouslySetInnerHTML={{ __html: md.render(doc.description) }}></div>}
                                  {doc.published && <strong>Published: {doc.published}</strong>}
                                </div>
                              </div>
                            </div>
                          </div>
                        </li>
                      );
                    })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export const getStaticProps = async () => {
  const response = await fetchContent({
    components: ["documentation", "socialMedia"],
  });

  const getContent = (type) => response.find((item) => item.type === type);
  const content = getContent("documentation");
  const socialContent = getContent("socialMedia");

  const categories = [...new Set(content.data.items.map((doc) => doc.fields.documentationCategory[0]))];

  const documents = content.data.items.map((doc) => {
    return {
      category: doc.fields.documentationCategory[0] || null,
      icon: doc.fields.documentationCategoryIcon,
      name: doc.fields.documentationName,
      link: doc.fields.documentationLink || null,
      file: doc.fields.documentationFile || null,
      description: doc.fields.documentationDescription || null,
      language: doc.fields.documentationLanguage[0] || null,
      published: doc.fields.documentationPublishedDate || null,
      investor: doc.fields.documentationUsers ? doc.fields.documentationUsers.map((r) => r.fields.userType) : [],
      region: doc.fields.documentationRegion ? doc.fields.documentationRegion.filter((r) => r.fields).map((r) => r.fields.regionOrCountryName) : [],
    };
  });

  return {
    props: { categories, documents, socialContent },
    revalidate: 300,
  };
};

export async function getStaticPaths() {
  const regions = getRegions();

  let pathsWithRegions = regions.map((region) => ({ params: { region: region } })).flat();
  const paths = pathsWithRegions;
  return {
    paths,
    fallback: false,
  };
}

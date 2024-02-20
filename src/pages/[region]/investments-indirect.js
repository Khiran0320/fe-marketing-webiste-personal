/* eslint-disable @next/next/no-img-element */
import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { fetchContent } from "@lib/contenful";
import { getRegions } from "@utils/regions";
import { useEffect, useState } from "react";

export default function InvestmentsInDirect({ content }) {
  const [items, setItems] = useState(null);
  const [slogan, setSlogan] = useState(null);
  const [previewIndex, setPreviewIndex] = useState(null);
  const [preview, setPreview] = useState("");

  const getContent = (type) => content.find((item) => item.type === type);

  const showPreview = (item, index) => {
    setPreviewIndex(index);
    setPreview(item.description.content[0].content[0].value);
  };

  useEffect(() => {
    const response = getContent("homePortfolio");
    const pageResponse = getContent("cookies");
    const pageSlogan = pageResponse.data.items.find((i) => i.fields.id === "Portfolio").fields.content;
    const data = response.data.items
      .map((i) => i.fields)
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .filter((i) => i.type === "indirect");
    setItems(data);
    setSlogan(pageSlogan);
  }, [content]);

  return (
    <Layout darkModeFooter={true} socials={getContent("socialMedia")}>
      <div className="position-relative pt-5">
        <div className="position-absolute top-0 bottom-0 start-0 w-100 bg-position-bottom-center bg-size-cover bg-repeat-0" style={{ opacity: "0.2", filter: "grayscale(1)", backgroundImage: "url(assets/img/Fineqia_Abstract_Widescreen_33.png)" }}></div>

        <div className="container position-relative  pt-5 px-3">
          <Breadcrumb />

          <div className="row pb-5 mb-md-2 mb-lg-4 mb-xl-5 text-center">
            <h5>Investments in Network Infrastructure</h5>
            <section
              className="container pb-2 pb-lg-3 mx-auto"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                justifyContent: "center",
                justifyItems: "center",
                alignItems: "center",
              }}
            >
              {items &&
                items.map((item, index) => {
                  if (item.category === "Investments in Network Infrastructure") {
                    return (
                      <div
                        className="m-5 text-center"
                        style={{
                          maxWidth: "150px",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "20px",
                          justifyContent: "space-between",
                          position: "relative",
                        }}
                      >
                        <img
                          src={`${item.companyLogo.fields.file.url}`}
                          className="rounded-3"
                          alt="Image"
                          style={{
                            maxWidth: "150px",
                            maxHeight: "100px",
                          }}
                        />
                        {item.description && (
                          <button
                            type="button"
                            className="btn btn-outline-primary"
                            style={{
                              width: "100px",
                            }}
                            onClick={() => showPreview(item, index)}
                          >
                            More
                          </button>
                        )}
                        {previewIndex === index && (
                          <div
                            className="preview"
                            style={{
                              background: "#f99172",
                              color: "white",
                              borderRadius: " 1.25rem",
                              minWidth: "300px",
                              padding: "10px",
                              position: "absolute",
                              textAlign: "left",
                              zIndex: "100",
                            }}
                          >
                            <span
                              onClick={() => {
                                setPreviewIndex(null);
                              }}
                              style={{
                                fontSize: "1.5rem",
                                cursor: "pointer",
                                textAlign: "right",
                                display: "block",
                                marginRight: "10px",
                              }}
                            >
                              &#215;
                            </span>
                            <p style={{ fontSize: "0.8rem" }}>{preview}</p>
                          </div>
                        )}
                      </div>
                    );
                  }
                })}
            </section>
            <h5>Investments in dApps / Protocols</h5>
            <section
              className="container pb-2 pb-lg-3 mx-auto"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                justifyContent: "center",
                justifyItems: "center",
                alignItems: "center",
              }}
            >
              {items &&
                items.map((item, index) => {
                  if (item.category === "Investments in dApps / Protocols") {
                    return (
                      <div
                        className="m-5 text-center"
                        style={{
                          maxWidth: "150px",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "20px",
                          justifyContent: "space-between",
                          position: "relative",
                        }}
                      >
                        <img
                          src={`${item.companyLogo.fields.file.url}`}
                          className="rounded-3"
                          alt="Image"
                          style={{
                            maxWidth: "150px",
                            maxHeight: "100px",
                          }}
                        />
                        {item.description && (
                          <button
                            type="button"
                            className="btn btn-outline-primary"
                            style={{
                              width: "100px",
                            }}
                            onClick={() => showPreview(item, index)}
                          >
                            More
                          </button>
                        )}
                        {previewIndex === index && (
                          <div
                            className="preview"
                            style={{
                              background: "#f99172",
                              color: "white",
                              borderRadius: " 1.25rem",
                              minWidth: "300px",
                              padding: "10px",
                              position: "absolute",
                              textAlign: "left",
                              zIndex: "100",
                            }}
                          >
                            <span
                              onClick={() => {
                                setPreviewIndex(null);
                              }}
                              style={{
                                fontSize: "1.5rem",
                                cursor: "pointer",
                                textAlign: "right",
                                display: "block",
                                marginRight: "10px",
                              }}
                            >
                              &#215;
                            </span>
                            <p style={{ fontSize: "0.8rem" }}>{preview}</p>
                          </div>
                        )}
                      </div>
                    );
                  }
                })}
            </section>
            <h5>Investments in Tokens</h5>
            <section
              className="container pb-2 pb-lg-3 mx-auto"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                justifyContent: "center",
                justifyItems: "center",
                alignItems: "center",
              }}
            >
              {items &&
                items.map((item, index) => {
                  if (item.category === "Investments in Tokens") {
                    return (
                      <div
                        className="m-5 text-center"
                        style={{
                          maxWidth: "150px",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "20px",
                          justifyContent: "space-between",
                          position: "relative",
                        }}
                      >
                        <img
                          src={`${item.companyLogo.fields.file.url}`}
                          className="rounded-3"
                          alt="Image"
                          style={{
                            maxWidth: "150px",
                            maxHeight: "100px",
                          }}
                        />
                        {item.description && (
                          <button
                            type="button"
                            className="btn btn-outline-primary"
                            style={{
                              width: "100px",
                            }}
                            onClick={() => showPreview(item, index)}
                          >
                            More
                          </button>
                        )}
                        {previewIndex === index && (
                          <div
                            className="preview"
                            style={{
                              background: "#f99172",
                              color: "white",
                              borderRadius: " 1.25rem",
                              minWidth: "300px",
                              padding: "10px",
                              position: "absolute",
                              textAlign: "left",
                              zIndex: "100",
                            }}
                          >
                            <span
                              onClick={() => {
                                setPreviewIndex(null);
                              }}
                              style={{
                                fontSize: "1.5rem",
                                cursor: "pointer",
                                textAlign: "right",
                                display: "block",
                                marginRight: "10px",
                              }}
                            >
                              &#215;
                            </span>
                            <p style={{ fontSize: "0.8rem" }}>{preview}</p>
                          </div>
                        )}
                      </div>
                    );
                  }
                })}
            </section>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export const getStaticProps = async () => {
  const content = await fetchContent({
    components: ["homePortfolio", "cookies", "socialMedia"],
  });

  return {
    props: { content },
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

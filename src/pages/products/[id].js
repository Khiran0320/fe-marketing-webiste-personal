import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { fetchContent } from "@lib/contenful";
import Head from "next/head";
import Link from "next/link";
import { useEffect, useState } from "react";
const md = require("markdown-it")({
  html: true,
});

export default function Product({ product }) {
  // console.log(product);
  const [scroll, setScroll] = useState(false);
  useEffect(() => {
    window.addEventListener("scroll", () => {
      setScroll(window.scrollY > 450);
    });
  }, []);

  return (
    <>
      <Head>
        <title>Fineqia - Products - {product.productName}</title>
      </Head>
      <Layout darkModeFooter={true}>
        <div className="position-relative pt-5">
          <div className="product-hero mt-5 pb-4">
            <div className="container pt-3">
              <Breadcrumb />
              <div className="position-relative zindex-5"></div>
              <div className="d-flex pb-4">
                <span className="badge dark-mode bg-dark fs-sm me-2">{product.productTicker}</span>
                <span className="badge dark-mode bg-dark fs-sm me-2">{product.productCategory[0]}</span>
              </div>
              <h1>{product.productName}</h1>
              <p className="fs-lg text-dark opacity-70">{product.productTagline}</p>
            </div>
          </div>

          <section className="container mt-lg-4 mt-xl-5">
            <div className="row">
              {/* Sidebar */}
              <aside className="col-lg-4 col-md-5 offset-xl-1 order-2 mb-5">
                <div style={{ marginTop: "-360px" }}></div>
                <div className={`product-sidebar navbar-sticky position-sticky 0 pt-5`}>
                  <div className="pt-5 mt-md-3">
                    <div className="card-body">
                      <div className="card shadow-sm p-sm-3">
                        {product &&
                          Object.entries(product.productKeyFacts).map((item, index) => {
                            return (
                              <>
                                <h6 key={index} className={index === 0 ? "mt-0 mb-3" : "my-3"}>
                                  {item[0]}
                                </h6>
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
                                                  <>
                                                    <span key={j}>{s}</span>
                                                    <br />
                                                  </>
                                                );
                                              })}
                                            </td>
                                          ) : (
                                            <td>{entry[1]}</td>
                                          )}
                                        </tr>
                                      );
                                    })}
                                  </tbody>
                                </table>
                              </>
                            );
                          })}
                      </div>
                    </div>
                  </div>
                </div>
              </aside>

              <nav className="mb-5 product-subnav">
                <ul className="navbar-nav navbar-product me-auto mb-2 mb-lg-0">
                  <li className="nav-item dropdown dropdown-hover">
                    <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown-1" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                      Nav Item #1
                    </a>
                    <ul className="dropdown-menu dropdown-menu-md" aria-labelledby="navbarDropdown-1">
                      <li>
                        <Link href="/board" passHref>
                          <a className="dropdown-item">Document #1</a>
                        </Link>
                      </li>
                    </ul>
                  </li>

                  <li className="nav-item dropdown dropdown-hover">
                    <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown-2" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                      Nav Item #2
                    </a>
                    <ul className="dropdown-menu dropdown-menu-md" aria-labelledby="navbarDropdown-2">
                      <li>
                        <Link href="/committees" passHref>
                          <a className="dropdown-item">Document #2</a>
                        </Link>
                      </li>
                    </ul>
                  </li>
                  <li className="nav-item">
                    <Link href="/faq" passHref>
                      <span className="nav-link pointer"> Nav Item #3</span>
                    </Link>
                  </li>
                </ul>
              </nav>

              {/* Content */}
              <div className="col-xl-7 col-lg-8 col-md-7 order-1 mb-5">
                <h2 className="h1 pb-md-2 pb-lg-3">Description</h2>
                <div className="prose prose-slate" dangerouslySetInnerHTML={{ __html: md.render(product.productDescription.content[0].content[0].value) }}></div>

                <h2 className="h1 pt-md-4 pt-lg-4 pt-xl-4 pb-md-3 pb-lg-4 mb-md-4">Details</h2>
                <div className="steps steps-sm">
                  <div className="step">
                    <div className="step-number">
                      <div className="step-number-inner"></div>
                    </div>
                    <div className="step-body">
                      <h4 className="mb-2">Title</h4>
                      <p className="mb-0">Nulla faucibus mauris pellentesque blandit faucibus non. Sit ut et at suspendisse gravida hendrerit tempus placerat.</p>
                    </div>
                  </div>
                  <div className="step">
                    <div className="step-number">
                      <div className="step-number-inner"></div>
                    </div>
                    <div className="step-body">
                      <h4 className="mb-2">Title</h4>
                      <p className="mb-0">Lobortis diam elit id nibh ultrices sed penatibus donec. Nibh iaculis eu sit cras ultricies. Nam eu eget etiam egestas donec scelerisque ut ac enim. Vitae ac nisl, enim nec accumsan vitae est.</p>
                    </div>
                  </div>
                  <div className="step">
                    <div className="step-number">
                      <div className="step-number-inner"></div>
                    </div>
                    <div className="step-body">
                      <h4 className="mb-2">Title</h4>
                      <p className="mb-0">Duis euismod enim, facilisis risus tellus pharetra lectus diam neque. Nec ultrices mi faucibus est. Magna ullamcorper potenti elementum ultricies auctor.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div className="pt-5 pb-4 border-top">
            <div className="container pt-3">
              <div className="trading-info-wrap">
                <div className="info border-end" style={{ padding: "0 30px 0 0" }}>
                  {product &&
                    Object.entries(product.productTradingInformation).map((item, index) => {
                      return (
                        <>
                          <h6 key={index} className={index === 0 ? "mt-0 mb-3" : "my-3"}>
                            {item[0]}
                          </h6>
                          <table className="side-table">
                            <thead></thead>
                            <tbody>
                              {item[1].map((entry, i) => {
                                return Object.entries(entry).map((e, j) => {
                                  return (
                                    <tr key={j}>
                                      <td>{e[0]}</td>
                                      {typeof e[1] === "object" ? (
                                        <td>
                                          {e[1].map((s, j) => {
                                            return (
                                              <>
                                                <span key={j}>{s}</span>
                                                <br />
                                              </>
                                            );
                                          })}
                                        </td>
                                      ) : (
                                        <td>{e[1]}</td>
                                      )}
                                    </tr>
                                  );
                                });
                              })}
                            </tbody>
                          </table>
                        </>
                      );
                    })}
                </div>
                <div className="info" style={{ padding: "0 0 0 30px" }}>
                  {product &&
                    Object.entries(product.productTradingInformation).map((item, index) => {
                      return (
                        <>
                          <h6 key={index} className={index === 0 ? "mt-0 mb-3" : "my-3"}>
                            Section
                          </h6>
                        </>
                      );
                    })}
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
            <div className="container pt-3">
              <h1>Research</h1>
              <p>
                {product.productResearch.content[0].content[0].value} <br />
                {product.productResearch.content[0]?.content[1]?.value || ""}
              </p>
            </div>
          </div>

          {/* Custom footer */}
          <footer className="footer pb-4 pt-5 bg-secondary product-footer">
            <div className="container">
              <div className="row">
                <div className="prose prose-slate" dangerouslySetInnerHTML={{ __html: md.render(product.productDisclaimer.content[0].content[0].value) }}></div>
              </div>
            </div>
          </footer>
        </div>
      </Layout>
    </>
  );
}

export async function getStaticPaths() {
  let content = await fetchContent({
    components: ["productsEtp"],
  });
  const getContent = (type) => content.find((item) => item.type === type);
  content = getContent("productsEtp");
  const paths = content.data.items.map((item) => ({ params: { id: item.fields.productIdName } }));
  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  let content = await fetchContent({
    components: ["productsEtp"],
  });
  const getContent = (type) => content.find((item) => item.type === type);
  content = getContent("productsEtp");
  const product = content.data.items.filter((item) => item.fields.productIdName === params.id)[0].fields || {};
  return {
    props: {
      product,
    },
  };
}

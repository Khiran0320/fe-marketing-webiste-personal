/* eslint-disable @next/next/no-img-element */
import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { getRegions } from "@utils/regions";
import Masonry from "react-masonry-css";
const md = require("markdown-it")({
  html: true,
});

import { useCallback } from "react";
import Particles from "react-particles";
import { loadSlim } from "tsparticles-slim";

import { useCallback } from "react";
import Particles from "react-particles";
import { loadSlim } from "tsparticles-slim";

import { fetchContent } from "@lib/contenful";
import { useState } from "react";

const breakpointColumnsObj = {
  default: 2,
  1100: 2,
  700: 1,
  500: 1,
};

export default function Research({ itemsHome, items, categories, content }) {
export default function Research({ itemsHome, items, categories, content }) {
  const [picked, setPicked] = useState(items);
  const [searchInput, setSearchInput] = useState("");

  const pick = (filterCategory) => {
    const picks = !filterCategory ? items : items.filter((doc) => doc.researchCategory[0] === filterCategory);
    setPicked(picks);
  };

  const getContent = (type) => [content].find((item) => item.type === type);

  const getContent = (type) => [content].find((item) => item.type === type);

  const searchItems = (e) => {
    const searchValue = e.target.value;
    if (searchValue === "") {
      setPicked(items);
    } else {
      setSearchInput(searchValue);
      const filteredResearch = items.filter((item) => {
        return Object.values(item).join("").toLowerCase().includes(searchInput.toLowerCase());
      });
      setPicked(filteredResearch);
    }
  };

  const particlesInit = useCallback(async engine => {
    await loadSlim(engine);
  }, []);

  return (
    <Layout darkModeFooter={true} className="position-relative" socials={getContent("socialMedia")}>
    <Layout darkModeFooter={true} className="position-relative" socials={getContent("socialMedia")}>
      <div className="position-relative pt-5">
        <div className="position-relative  pt-5">
          <div className="heading research position-relative" style={{background: 'black'}}>
          <Particles id="tsparticles" url="/assets/particlesjs-config.json" init={particlesInit}/>
            <div className="overlay"></div>
            <div className="container position-relative">
              <div className="pt-3 dark-mode">
                <Breadcrumb />
              </div>
              <h1 className="pb-3 pb-lg-4">
                {itemsHome[0].heading} <br />{" "}
                <small className="fs-sm d-block pt-4 fw-light" style={{ maxWidth: "380px" }}>
                  {itemsHome[0].description.content[0].content[0].value}
                </small>
              </h1>
            </div>
          </div>
          <div className="container position-relative pt-5 px-3">
            <section className="mt-4 mb-lg-5 mb-5 pt-lg-2 pb-5">
              <div className="row">
                <div className="col-xl-9 col-lg-8">
                  <div className="pe-xl-5">
                    <Masonry breakpointCols={breakpointColumnsObj} className="my-masonry-grid" columnClassName="my-masonry-grid_column">
                      {picked &&
                        picked
                          .sort((a, b) => new Date(b.reportDate).getTime() - new Date(a.reportDate).getTime())
                          .map((item, index) => {
                            if (item.researchImage) {
                              return (
                                <div className="masonry-grid-item col pb-2 pb-lg-3">
                                  <article className="card border-0 bg-transparent">
                                    <div className="position-relative overflow-hidden rounded-3">
                                      {item.isResearchReportFileAvailable ? <a href={item.researchLink} download={true} className="position-absolute top-0 start-0 w-100 h-100" aria-label="Read more" rel="noreferrer"></a> : <a href={item.researchLink} target="_blank" className="position-absolute top-0 start-0 w-100 h-100" aria-label="Read more" rel="noreferrer"></a>}
                                      <a href={item.researchLink} target="_blank" className="position-absolute top-0 start-0 w-100 h-100" aria-label="Read more" rel="noreferrer"></a>
                                      {item.isResearchReportFileAvailable ? <a href={item.researchLink} download={true} className="position-absolute top-0 start-0 w-100 h-100" aria-label="Read more" rel="noreferrer"></a> : <a href={item.researchLink} target="_blank" className="position-absolute top-0 start-0 w-100 h-100" aria-label="Read more" rel="noreferrer"></a>}
                                      <a href={item.researchLink} target="_blank" className="position-absolute top-0 start-0 w-100 h-100" aria-label="Read more" rel="noreferrer"></a>
                                      <img src={`https:${item.researchImage.fields.file.url}`} alt="Image" />
                                    </div>
                                    <div className="card-body pb-1 px-0">
                                      <a href="#" className="badge fs-sm text-black bg-secondary shadow-secondary text-decoration-none mb-3">
                                        {item.researchCategory[0]}
                                      </a>
                                      <h3 className="h4">{item.researchName}</h3>
                                      <div className="mb-4 prose" dangerouslySetInnerHTML={{ __html: md.render(`${item.researchDescription.substring(0, 300)} ${item.researchDescription.length >= 300 && "..."}`) }}></div>
                                      <div className="d-flex align-items-center text-muted">
                                        <div className="fs-sm pe-3 me-3">{item.reportDate}</div>
                                      </div>
                                    </div>
                                  </article>
                                </div>
                              );
                            } else {
                              return (
                                <div className="masonry-grid-item col pb-2 pb-lg-3">
                                  <article className="card">
                                    {item.isResearchReportFileAvailable ? (
                                      <a href={item.researchLink} download={true} rel="noreferrer">
                                        <div className="card-body">
                                          <div className="d-flex justify-content-between mb-3">
                                            <a href="#" className="badge fs-sm text-black bg-secondary shadow-secondary text-decoration-none">
                                              {item.researchCategory[0]}
                                            </a>
                                          </div>
                                          <h3 className="h4">{item.researchName}</h3>
                                          {item.researchDescription && <div className="mb-4 prose" dangerouslySetInnerHTML={{ __html: md.render(item.researchDescription) }}></div>}
                                          <div className="d-flex align-items-center text-muted">
                                            <div className="fs-sm pe-3 me-3">{item.reportDate}</div>
                                          </div>
                                        </div>
                                      </a>
                                    ) : (
                                      <a href={item.researchLink} target="_blank" rel="noreferrer">
                                        <div className="card-body">
                                          <div className="d-flex justify-content-between mb-3">
                                            <a href="#" className="badge fs-sm text-black bg-secondary shadow-secondary text-decoration-none">
                                              {item.researchCategory[0]}
                                            </a>
                                          </div>
                                          <h3 className="h4">{item.researchName}</h3>
                                          {item.researchDescription && <div className="mb-4 prose" dangerouslySetInnerHTML={{ __html: md.render(item.researchDescription) }}></div>}
                                          <div className="d-flex align-items-center text-muted">
                                            <div className="fs-sm pe-3 me-3">{item.reportDate}</div>
                                          </div>
                                        </div>
                                      </a>
                                    )}
                                    {item.isResearchReportFileAvailable ? (
                                      <a href={item.researchLink} download={true} rel="noreferrer">
                                        <div className="card-body">
                                          <div className="d-flex justify-content-between mb-3">
                                            <a href="#" className="badge fs-sm text-black bg-secondary shadow-secondary text-decoration-none">
                                              {item.researchCategory[0]}
                                            </a>
                                          </div>
                                          <h3 className="h4">{item.researchName}</h3>
                                          {item.researchDescription && <div className="mb-4 prose" dangerouslySetInnerHTML={{ __html: md.render(item.researchDescription) }}></div>}
                                          <div className="d-flex align-items-center text-muted">
                                            <div className="fs-sm pe-3 me-3">{item.reportDate}</div>
                                          </div>
                                        </div>
                                      </a>
                                    ) : (
                                      <a href={item.researchLink} target="_blank" rel="noreferrer">
                                        <div className="card-body">
                                          <div className="d-flex justify-content-between mb-3">
                                            <a href="#" className="badge fs-sm text-black bg-secondary shadow-secondary text-decoration-none">
                                              {item.researchCategory[0]}
                                            </a>
                                          </div>
                                          <h3 className="h4">{item.researchName}</h3>
                                          {item.researchDescription && <div className="mb-4 prose" dangerouslySetInnerHTML={{ __html: md.render(item.researchDescription) }}></div>}
                                          <div className="d-flex align-items-center text-muted">
                                            <div className="fs-sm pe-3 me-3">{item.reportDate}</div>
                                          </div>
                                        </div>
                                      </a>
                                    )}
                                  </article>
                                </div>
                              );
                            }
                          })}
                    </Masonry>
                  </div>
                </div>
                {items[0] && items[0].researchName ? (
                  <aside className="col-xl-3 col-lg-4">
                    <div className="offcanvas offcanvas-end offcanvas-expand-lg" id="blog-sidebar" tabIndex="-1">
                      <div className="offcanvas-header border-bottom">
                        <h3 className="offcanvas-title fs-lg">Sidebar</h3>
                        <button type="button" className="btn-close" data-bs-dismiss="offcanvas"></button>
                      </div>

                      <div className="offcanvas-body">
                        <form className="input-group mb-4">
                          <input type="text" placeholder="Search" onChange={searchItems} className="form-control rounded pe-5" />
                          <i className="bx bx-search position-absolute top-50 end-0 translate-middle-y me-3 fs-lg zindex-5"></i>
                        </form>

                        <div className="card card-body mb-4">
                          <h3 className="h5">Categories</h3>
                          <ul className="nav flex-column fs-sm">
                            {/* category item */}
                            <li className="nav-item mb-1 pointer" onClick={() => pick(null)}>
                              <span className="nav-link py-1 px-0">
                                All <span className="fw-normal opacity-60 ms-1">({categories.items.length})</span>
                                All <span className="fw-normal opacity-60 ms-1">({categories.items.length})</span>
                              </span>
                            </li>
                            {categories &&
                              categories.ids
                                .sort((a, b) => categories.counts[b] - categories.counts[a])
                                .map((category, index) => {
                                  return (
                                    <li key={index} className="nav-item mb-1 pointer" onClick={() => pick(category)}>
                                      <span className="nav-link py-1 px-0">
                                        {category} <span className="fw-normal opacity-60 ms-1">({categories.counts[category]})</span>
                                      </span>
                                    </li>
                                  );
                                })}
                          </ul>
                        </div>

                        <div className="card card-body border-0 position-relative mb-4">
                          <span className="position-absolute top-0 start-0 w-100 h-100 bg-gradient-primary opacity-10 rounded-3"></span>
                          <div className="position-relative zindex-2">
                            <h3 className="h5">Popular</h3>
                            <ul className="list-unstyled mb-0">
                              {/* popular item */}
                              <li className="dpb-3 mb-3">
                                <h4 className="h6 mb-2">
                                  <a href="#">{items[0] && items[0].researchName}</a>
                                </h4>
                                <div className="d-flex align-items-center text-muted pt-1">
                                  <div className="fs-xs pe-3 me-3">{items[0] && items[0].reportDate}</div>
                                </div>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </aside>
                ) : (
                  <div className="d-flex justify-content-center" style={{ maxWidth: "640px", marginBottom: "-50px" }}>
                    <h6>{itemsHome[0].noResearchItemsMessage}</h6>
                  </div>
                )}
              </div>
            </section>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export const getStaticProps = async () => {
  const response = await fetchContent({
    components: ["research", "researchHome", "socialMedia"],
    components: ["research", "researchHome", "socialMedia"],
  });

  const getContent = (type) => response.find((item) => item.type === type);
  const content = getContent("research");
  const contentHome = getContent("researchHome");
  const socialContent = getContent("socialMedia");
  const socialContent = getContent("socialMedia");
  const items = content.data.items.map((item) => item.fields);
  const itemsHome = contentHome.data.items.map((item) => item.fields);
  const categories = {
    ids: [...new Set(items.map((item) => item.researchCategory[0]))],
    items: items.map((item) => {
      return {
        name: item.researchCategory[0],
      };
    }),
  };

  categories.counts = categories.items.reduce((acc, curr) => {
    const str = curr.name;
    acc[str] = (acc[str] || 0) + 1;
    return acc;
  }, {});

  return {
    props: { itemsHome, items, categories, content: socialContent },
    props: { itemsHome, items, categories, content: socialContent },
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

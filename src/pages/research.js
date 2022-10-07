import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import Masonry from "react-masonry-css";

// import { fetchContent } from "@lib/contenful";

const breakpointColumnsObj = {
  default: 2,
  1100: 2,
  700: 1,
  500: 1,
};

export default function Research({ content }) {
  return (
    <Layout darkModeFooter={true} className="position-relative">
      <div className="position-relative pt-5">
        <div className="position-relative  pt-5">
          <div className="heading research position-relative">
            <div className="overlay"></div>
            <div className="container position-relative">
              <div className="pt-3 dark-mode">
                <Breadcrumb />
              </div>
              <h1 className="pb-3 pb-lg-4">Research</h1>
            </div>
          </div>
          <div className="container position-relative pt-5 px-3">
            <section className="mt-4 mb-lg-5 mb-5 pt-lg-2 pb-5">
              <div className="row">
                <div className="col-xl-9 col-lg-8">
                  <div className="pe-xl-5">
                    <Masonry breakpointCols={breakpointColumnsObj} className="my-masonry-grid" columnClassName="my-masonry-grid_column">
                      {/* item */}
                      <div className="masonry-grid-item col pb-2 pb-lg-3">
                        <article className="card border-0 bg-transparent">
                          <div className="position-relative overflow-hidden rounded-3">
                            <a href="blog-single.html" className="position-absolute top-0 start-0 w-100 h-100" aria-label="Read more"></a>
                            <a href="#" className="btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3" data-bs-toggle="tooltip" data-bs-placement="left" title="Read later">
                              <i className="bx bx-bookmark"></i>
                            </a>
                            <img src="/assets/img/blog/05.jpg" alt="Image" />
                          </div>
                          <div className="card-body pb-1 px-0">
                            <a href="#" className="badge fs-sm text-white bg-info shadow-info text-decoration-none mb-3">
                              Digital
                            </a>
                            <h3 className="h4">
                              <a href="blog-single.html">Inclusive Marketing: Why and How Does it Work?</a>
                            </h3>
                            <p className="mb-4">Nunc aliquet scelerisque pellentesque imperdiet tortor elit, dictum. Tristique odio at dignissim viverra aliquet eleifend erat. Tellus, at arcu, egestas praesent.</p>
                            <div className="d-flex align-items-center text-muted">
                              <div className="fs-sm border-end pe-3 me-3">Oct 9, 2021</div>
                              <div className="d-flex align-items-center me-3">
                                <i className="bx bx-like fs-lg me-1"></i>
                                <span className="fs-sm">5</span>
                              </div>
                              <div className="d-flex align-items-center me-3">
                                <i className="bx bx-comment fs-lg me-1"></i>
                                <span className="fs-sm">0</span>
                              </div>
                              <div className="d-flex align-items-center">
                                <i className="bx bx-share-alt fs-lg me-1"></i>
                                <span className="fs-sm">2</span>
                              </div>
                            </div>
                          </div>
                        </article>
                      </div>
                      {/* item */}
                      <div className="masonry-grid-item col pb-2 pb-lg-3">
                        <article className="card">
                          <div className="card-body">
                            <div className="d-flex justify-content-between mb-3">
                              <a href="#" className="badge fs-sm text-white bg-warning shadow-warning text-decoration-none">
                                Busiess
                              </a>
                              <a href="#" className="btn btn-icon btn-secondary btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3" data-bs-toggle="tooltip" data-bs-placement="left" title="Read later">
                                <i className="bx bx-bookmark"></i>
                              </a>
                            </div>
                            <h3 className="h4">
                              <a href="blog-single.html">A Study on Smartwatch Design Qualities and Peoples Preferences</a>
                            </h3>
                            <p className="mb-3">Dignissim varius vehicula sagittis, cursus purus, congue. Tempor aliquam ut ridiculus dolor nibh felis. Feugiat in ut neque pellentesque. Urna adipiscing sodales pretium, pretium ornare enim lacus, ultrices amet. Enim in facilisis sit scelerisque sit.</p>
                            <div className="d-flex align-items-center text-muted">
                              <div className="fs-sm border-end pe-3 me-3">Sep 3, 2021</div>
                              <div className="d-flex align-items-center me-3">
                                <i className="bx bx-like fs-lg me-1"></i>
                                <span className="fs-sm">8</span>
                              </div>
                              <div className="d-flex align-items-center me-3">
                                <i className="bx bx-comment fs-lg me-1"></i>
                                <span className="fs-sm">7</span>
                              </div>
                              <div className="d-flex align-items-center">
                                <i className="bx bx-share-alt fs-lg me-1"></i>
                                <span className="fs-sm">4</span>
                              </div>
                            </div>
                          </div>
                        </article>
                      </div>
                    </Masonry>
                  </div>
                </div>
                <aside className="col-xl-3 col-lg-4">
                  <div className="offcanvas offcanvas-end offcanvas-expand-lg" id="blog-sidebar" tabIndex="-1">
                    <div className="offcanvas-header border-bottom">
                      <h3 className="offcanvas-title fs-lg">Sidebar</h3>
                      <button type="button" className="btn-close" data-bs-dismiss="offcanvas"></button>
                    </div>

                    <div className="offcanvas-body">
                      <form className="input-group mb-4">
                        <input type="text" placeholder="Search the blog..." className="form-control rounded pe-5" />
                        <i className="bx bx-search position-absolute top-50 end-0 translate-middle-y me-3 fs-lg zindex-5"></i>
                      </form>

                      <div className="card card-body mb-4">
                        <h3 className="h5">Categories</h3>
                        <ul className="nav flex-column fs-sm">
                          <li className="nav-item mb-1">
                            <a href="#" className="nav-link py-1 px-0 active">
                              All topics <span className="fw-normal opacity-60 ms-1">(48)</span>
                            </a>
                          </li>
                          <li className="nav-item mb-1">
                            <a href="#" className="nav-link py-1 px-0">
                              Digital <span className="fw-normal opacity-60 ms-1">(12)</span>
                            </a>
                          </li>
                          <li className="nav-item mb-1">
                            <a href="#" className="nav-link py-1 px-0">
                              Marketing <span className="fw-normal opacity-60 ms-1">(5)</span>
                            </a>
                          </li>
                          <li className="nav-item mb-1">
                            <a href="#" className="nav-link py-1 px-0">
                              Startups <span className="fw-normal opacity-60 ms-1">(10)</span>
                            </a>
                          </li>
                          <li className="nav-item mb-1">
                            <a href="#" className="nav-link py-1 px-0">
                              Technology <span className="fw-normal opacity-60 ms-1">(9)</span>
                            </a>
                          </li>
                          <li className="nav-item mb-1">
                            <a href="#" className="nav-link py-1 px-0">
                              Business <span className="fw-normal opacity-60 ms-1">(4)</span>
                            </a>
                          </li>
                          <li className="nav-item">
                            <a href="#" className="nav-link py-1 px-0">
                              Processes & Tools <span className="fw-normal opacity-60 ms-1">(3)</span>
                            </a>
                          </li>
                        </ul>
                      </div>

                      <div className="card card-body border-0 position-relative mb-4">
                        <span className="position-absolute top-0 start-0 w-100 h-100 bg-gradient-primary opacity-10 rounded-3"></span>
                        <div className="position-relative zindex-2">
                          <h3 className="h5">Popular posts</h3>
                          <ul className="list-unstyled mb-0">
                            <li className="border-bottom pb-3 mb-3">
                              <h4 className="h6 mb-2">
                                <a href="#">5 Bad Landing Page Examples &amp; How We Would Fix Them</a>
                              </h4>
                              <div className="d-flex align-items-center text-muted pt-1">
                                <div className="fs-xs border-end pe-3 me-3">12 hours ago</div>
                                <div className="d-flex align-items-center me-3">
                                  <i className="bx bx-like fs-base me-1"></i>
                                  <span className="fs-xs">8</span>
                                </div>
                                <div className="d-flex align-items-center me-3">
                                  <i className="bx bx-comment fs-base me-1"></i>
                                  <span className="fs-xs">4</span>
                                </div>
                                <div className="d-flex align-items-center">
                                  <i className="bx bx-share-alt fs-base me-1"></i>
                                  <span className="fs-xs">2</span>
                                </div>
                              </div>
                            </li>
                            <li className="border-bottom pb-3 mb-3">
                              <h4 className="h6 mb-2">
                                <a href="#">How Agile is Your Forecasting Process?</a>
                              </h4>
                              <div className="d-flex align-items-center text-muted pt-1">
                                <div className="fs-xs border-end pe-3 me-3">Oct 9, 2021</div>
                                <div className="d-flex align-items-center me-3">
                                  <i className="bx bx-like fs-base me-1"></i>
                                  <span className="fs-xs">4</span>
                                </div>
                                <div className="d-flex align-items-center me-3">
                                  <i className="bx bx-comment fs-base me-1"></i>
                                  <span className="fs-xs">1</span>
                                </div>
                                <div className="d-flex align-items-center">
                                  <i className="bx bx-share-alt fs-base me-1"></i>
                                  <span className="fs-xs">0</span>
                                </div>
                              </div>
                            </li>
                            <li>
                              <h4 className="h6 mb-2">
                                <a href="#">Inclusive Marketing: Why and How Does it Work?</a>
                              </h4>
                              <div className="d-flex align-items-center text-muted pt-1">
                                <div className="fs-xs border-end pe-3 me-3">Sep 13, 2021</div>
                                <div className="d-flex align-items-center me-3">
                                  <i className="bx bx-like fs-base me-1"></i>
                                  <span className="fs-xs">5</span>
                                </div>
                                <div className="d-flex align-items-center me-3">
                                  <i className="bx bx-comment fs-base me-1"></i>
                                  <span className="fs-xs">2</span>
                                </div>
                                <div className="d-flex align-items-center">
                                  <i className="bx bx-share-alt fs-base me-1"></i>
                                  <span className="fs-xs">4</span>
                                </div>
                              </div>
                            </li>
                          </ul>
                        </div>
                      </div>

                      <div className="card card-body mb-4">
                        <h3 className="h5">Tags</h3>
                        <div className="d-flex flex-wrap">
                          <a href="#" className="btn btn-outline-secondary btn-sm px-3 my-1 me-2">
                            #lifestyle
                          </a>
                          <a href="#" className="btn btn-outline-secondary btn-sm px-3 my-1 me-2">
                            #ux
                          </a>
                          <a href="#" className="btn btn-outline-secondary btn-sm px-3 my-1 me-2">
                            #tech
                          </a>
                          <a href="#" className="btn btn-outline-secondary btn-sm px-3 my-1 me-2">
                            #user
                          </a>
                          <a href="#" className="btn btn-outline-secondary btn-sm px-3 my-1 me-2">
                            #software
                          </a>
                          <a href="#" className="btn btn-outline-secondary btn-sm px-3 my-1 me-2">
                            #it
                          </a>
                          <a href="#" className="btn btn-outline-secondary btn-sm px-3 my-1 me-2">
                            #network
                          </a>
                          <a href="#" className="btn btn-outline-secondary btn-sm px-3 my-1 me-2">
                            #engineering
                          </a>
                        </div>
                      </div>

                      <div className="card mb-4">
                        <div className="card-body">
                          <h5 className="mb-4">Follow Us</h5>
                          <a href="#" className="btn btn-icon btn-sm btn-secondary btn-linkedin me-2 mb-2">
                            <i className="bx bxl-linkedin"></i>
                          </a>
                          <a href="#" className="btn btn-icon btn-sm btn-secondary btn-facebook me-2 mb-2">
                            <i className="bx bxl-facebook"></i>
                          </a>
                          <a href="#" className="btn btn-icon btn-sm btn-secondary btn-twitter me-2 mb-2">
                            <i className="bx bxl-twitter"></i>
                          </a>
                          <a href="#" className="btn btn-icon btn-sm btn-secondary btn-instagram me-2 mb-2">
                            <i className="bx bxl-instagram"></i>
                          </a>
                        </div>
                      </div>

                      <div className="card border-0 bg-faded-primary bg-repeat-0 bg-size-cover" style={{ minHeight: "25rem", backgroundImage: "url(/assets/img/blog/banner.png)" }}>
                        <div className="card-body">
                          <h5 className="h3 mb-4 pb-2 text-center">Ad Banner</h5>
                        </div>
                      </div>
                    </div>
                  </div>
                </aside>
              </div>
            </section>
          </div>
        </div>
      </div>
    </Layout>
  );
}

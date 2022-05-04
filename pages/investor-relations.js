import Image from "next/image";
import Layout from "../components/layout";
import Newsletter from "../components/newsletter";
import Breadcrumb from "../fragments/breadcrumb";

export default function InvestorsRelations() {
  return (
    <Layout darkModeFooter={true}>
      <div className="position-relative pt-5">
        <div className="container position-relative zindex-5 pt-5 px-3">
          <Breadcrumb />
          <section className="mb-lg-5">
            {/* Page title + Layout switcher + Search form */}
            <div className="row align-items-end gy-3 mb-4 pb-lg-3 pb-1">
              <div className="col-lg-4 col-md-4">
                <h1 className="mb-2 mb-md-0">Investors</h1>
              </div>
              {/* <div className="col-lg-8 col-md-8">
                <div className="row gy-2">
                  <div className="col-lg-4 col-sm-6">
                    <div className="d-flex align-items-center">
                      <select className="form-select">
                        <option>All categories</option>
                        <option value="processes-and-tools">Processes &amp; Tools</option>
                        <option value="startups">Startups</option>
                        <option value="digital">Digital</option>
                        <option value="strategy">Strategy</option>
                        <option value="business">Business</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-lg-8 col-sm-6">
                    <div className="input-group">
                      <input type="text" className="form-control pe-5 rounded" placeholder="Search articles..." />
                      <i className="bx bx-search position-absolute top-50 end-0 translate-middle-y me-3 zindex-5 fs-lg"></i>
                    </div>
                  </div>
                </div>
              </div> */}
            </div>

            <article className="card border-0 shadow-sm overflow-hidden mb-4">
              <div className="row g-0">
                <div className="col-sm-4 position-relative bg-position-center bg-repeat-0 bg-size-cover greyscale" style={{ backgroundImage: "url(assets/img/blog/01.jpg)", minHeight: "15rem" }}>
                  <a href="blog-single.html" className="position-absolute top-0 start-0 w-100 h-100" aria-label="Read more"></a>
                  <a href="#" className="btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3" data-bs-toggle="tooltip" data-bs-placement="left" title="Read later">
                    <i className="bx bx-bookmark"></i>
                  </a>
                </div>
                <div className="col-sm-8">
                  <div className="card-body">
                    <div className="d-flex align-items-center mb-3">
                      <a href="#" className="badge fs-sm text-nav bg-secondary text-decoration-none">
                        Processes &amp; Tools
                      </a>
                      <span className="fs-sm text-muted border-start ps-3 ms-3">Sep 3, 2021</span>
                    </div>
                    <h3 className="h4">
                      <a href="blog-single.html">5 Bad Landing Page Examples &amp; How We Would Fix Them</a>
                    </h3>
                    <p>Tellus sagittis dolor pellentesque vel porttitor magna aliquet arcu. Interdum risus mauris pulvinar et vel. Morbi tellus, scelerisque vel metus. Scelerisque arcu egestas ac commodo, ac nibh. Pretium ac elit sed nulla nec.</p>
                    <hr className="my-4" />
                    <div className="d-flex align-items-center justify-content-between">
                      <a href="#" className="d-flex align-items-center fw-bold text-dark text-decoration-none me-3">
                        <Image src="/assets/img/avatar/01.jpg" className="rounded-circle me-3" width="48" height="48" alt="Avatar" />
                        Jerome Bell
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            <article className="card border-0 shadow-sm overflow-hidden mb-4">
              <div className="row g-0">
                <div className="col-sm-4 position-relative bg-position-center bg-repeat-0 bg-size-cover greyscale" style={{ backgroundImage: "url(assets/img/blog/06.jpg)", minHeight: "15rem" }}>
                  <a href="blog-single.html" className="position-absolute top-0 start-0 w-100 h-100" aria-label="Read more"></a>
                  <a href="#" className="btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3" data-bs-toggle="tooltip" data-bs-placement="left" title="Read later">
                    <i className="bx bx-bookmark"></i>
                  </a>
                </div>
                <div className="col-sm-8">
                  <div className="card-body">
                    <div className="d-flex align-items-center mb-3">
                      <a href="#" className="badge fs-sm text-nav bg-secondary text-decoration-none">
                        Startups
                      </a>
                      <span className="fs-sm text-muted border-start ps-3 ms-3">Sep 10, 2021</span>
                    </div>
                    <h3 className="h4">
                      <a href="blog-single.html">How Agile is Your Forecasting Process?</a>
                    </h3>
                    <p>Nulla fringilla arcu justo augue fringilla in nunc volutpat sit. Dui diam, faucibus vitae ultricies vitae mollis nunc elementum. Et, habitasse porta neque tempor tellus ut. Sagittis odio porttitor erat viverra erat neque.</p>
                    <hr className="my-4" />
                    <div className="d-flex align-items-center justify-content-between">
                      <a href="#" className="d-flex align-items-center fw-bold text-dark text-decoration-none me-3">
                        <Image src="/assets/img/avatar/05.jpg" className="rounded-circle me-3" width="48" height="48" alt="Avatar" />
                        Albert Flores
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            <article className="card border-0 shadow-sm overflow-hidden mb-4">
              <div className="row g-0">
                <div className="col-sm-4 position-relative bg-position-center bg-repeat-0 bg-size-cover greyscale" style={{ backgroundImage: "url(assets/img/blog/05.jpg)", minHeight: "15rem" }}>
                  <a href="blog-single.html" className="position-absolute top-0 start-0 w-100 h-100" aria-label="Read more"></a>
                  <a href="#" className="btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3" data-bs-toggle="tooltip" data-bs-placement="left" title="Read later">
                    <i className="bx bx-bookmark"></i>
                  </a>
                </div>
                <div className="col-sm-8">
                  <div className="card-body">
                    <div className="d-flex align-items-center mb-3">
                      <a href="#" className="badge fs-sm text-nav bg-secondary text-decoration-none">
                        Digital
                      </a>
                      <span className="fs-sm text-muted border-start ps-3 ms-3">Oct 9, 2021</span>
                    </div>
                    <h3 className="h4">
                      <a href="blog-single.html">Inclusive Marketing: Why and How Does it Work?</a>
                    </h3>
                    <p>Nunc aliquet scelerisque pellentesque imperdiet tortor elit, dictum. Tristique odio at dignissim viverra aliquet eleifend erat. Tellus, at arcu, egestas praesent. Varius aliquet pharetra adipiscing tincidunt orci nec neque.</p>
                    <hr className="my-4" />
                    <div className="d-flex align-items-center justify-content-between">
                      <a href="#" className="d-flex align-items-center fw-bold text-dark text-decoration-none me-3">
                        <Image src="/assets/img/avatar/04.jpg" className="rounded-circle me-3" width="48" height="48" alt="Avatar" />
                        Jane Cooper
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            <article className="card border-0 shadow-sm overflow-hidden mb-4">
              <div className="row g-0">
                <div className="col-sm-4 position-relative bg-position-center bg-repeat-0 bg-size-cover greyscale" style={{ backgroundImage: "url(assets/img/blog/09.jpg)", minHeight: "15rem" }}>
                  <a href="blog-single.html" className="position-absolute top-0 start-0 w-100 h-100" aria-label="Read more"></a>
                  <a href="#" className="btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3" data-bs-toggle="tooltip" data-bs-placement="left" title="Read later">
                    <i className="bx bx-bookmark"></i>
                  </a>
                </div>
                <div className="col-sm-8">
                  <div className="card-body">
                    <div className="d-flex align-items-center mb-3">
                      <a href="#" className="badge fs-sm text-nav bg-secondary text-decoration-none">
                        Strategy
                      </a>
                      <span className="fs-sm text-muted border-start ps-3 ms-3">Sep 3, 2021</span>
                    </div>
                    <h3 className="h4">
                      <a href="blog-single.html">This Long-Awaited Technology May Finally Change the World</a>
                    </h3>
                    <p>Sapien, nulla placerat in at. Vitae tincidunt quam ornare massa porttitor. Neque a vitae feugiat in sit habitant integer. Cursus et at pulvinar sed neque vitae. Aliquam vitae hac phasellus purus lectus facilisi. Vitae vel ac quam.</p>
                    <hr className="my-4" />
                    <div className="d-flex align-items-center justify-content-between">
                      <a href="#" className="d-flex align-items-center fw-bold text-dark text-decoration-none me-3">
                        <Image src="/assets/img/avatar/02.jpg" className="rounded-circle me-3" width="48" height="48" alt="Avatar" />
                        Ralph Edwards
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            <article className="card border-0 shadow-sm overflow-hidden mb-4">
              <div className="row g-0">
                <div className="col-sm-4 position-relative bg-position-center bg-repeat-0 bg-size-cover greyscale" style={{ backgroundImage: "url(assets/img/blog/03.jpg)", minHeight: "15rem" }}>
                  <a href="blog-single.html" className="position-absolute top-0 start-0 w-100 h-100" aria-label="Read more"></a>
                  <a href="#" className="btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3" data-bs-toggle="tooltip" data-bs-placement="left" title="Read later">
                    <i className="bx bx-bookmark"></i>
                  </a>
                </div>
                <div className="col-sm-8">
                  <div className="card-body">
                    <div className="d-flex align-items-center mb-3">
                      <a href="#" className="badge fs-sm text-nav bg-secondary text-decoration-none">
                        Business
                      </a>
                      <span className="fs-sm text-muted border-start ps-3 ms-3">Sep 16, 2021</span>
                    </div>
                    <h3 className="h4">
                      <a href="blog-single.html">This Week in Search: New Limits and Exciting Features</a>
                    </h3>
                    <p>Aliquet donec cras amet orci in in neque. Ut sed diam quis consectetur purus lorem eu, sit. Aliquam eget arcu sed urna feugiat. In integer nisl at dui malesuada. Diam pellentesque lobortis elementum lacus at in lectus.</p>
                    <hr className="my-4" />
                    <div className="d-flex align-items-center justify-content-between">
                      <a href="#" className="d-flex align-items-center fw-bold text-dark text-decoration-none me-3">
                        <Image src="/assets/img/avatar/02.jpg" className="rounded-circle me-3" width="48" height="48" alt="Avatar" />
                        Ralph Edwards
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            <article className="card border-0 shadow-sm overflow-hidden mb-4">
              <div className="row g-0">
                <div className="col-sm-4 position-relative bg-position-center bg-repeat-0 bg-size-cover greyscale" style={{ backgroundImage: "url(assets/img/blog/02.jpg)", minHeight: "15rem" }}>
                  <a href="blog-single.html" className="position-absolute top-0 start-0 w-100 h-100" aria-label="Read more"></a>
                  <a href="#" className="btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3" data-bs-toggle="tooltip" data-bs-placement="left" title="Read later">
                    <i className="bx bx-bookmark"></i>
                  </a>
                </div>
                <div className="col-sm-8 col-md-7">
                  <div className="card-body">
                    <div className="d-flex align-items-center mb-3">
                      <a href="#" className="badge fs-sm text-nav bg-secondary text-decoration-none">
                        Digital
                      </a>
                      <span className="fs-sm text-muted border-start ps-3 ms-3">Aug 19, 2021</span>
                    </div>
                    <h3 className="h4">
                      <a href="blog-single.html">Why UX Design Matters and How it Affects Ranking</a>
                    </h3>
                    <p>In mauris porttitor tincidunt mauris massa sit lorem sed scelerisque. Fringilla pharetra vel massa enim sollicitudin cras. At pulvinar eget sociis adipiscing eget donec ultricies nibh tristique. Adipiscing dui orci ac purus lacus.</p>
                    <hr className="my-4" />
                    <div className="d-flex align-items-center justify-content-between">
                      <a href="#" className="d-flex align-items-center fw-bold text-dark text-decoration-none me-3">
                        <Image src="/assets/img/avatar/01.jpg" className="rounded-circle me-3" width="48" height="48" alt="Avatar" />
                        Jerome Bell
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            <nav aria-label="Page navigation example">
              <ul className="pagination justify-content-center pt-lg-3 pt-1">
                <li className="page-item">
                  <a href="#" className="page-link">
                    <i className="bx bx-chevron-left mx-n1"></i>
                  </a>
                </li>
                <li className="page-item disabled d-sm-none">
                  <span className="page-link text-body">2 / 4</span>
                </li>
                <li className="page-item active d-none d-sm-block">
                  <a href="#" className="page-link">
                    1
                  </a>
                </li>
                <li className="page-item d-none d-sm-block" aria-current="page">
                  <span className="page-link">
                    2<span className="visually-hidden">(current)</span>
                  </span>
                </li>
                <li className="page-item d-none d-sm-block">
                  <a href="#" className="page-link">
                    3
                  </a>
                </li>
                <li className="page-item d-none d-sm-block">
                  <a href="#" className="page-link">
                    4
                  </a>
                </li>
                <li className="page-item">
                  <a href="#" className="page-link">
                    <i className="bx bx-chevron-right mx-n1"></i>
                  </a>
                </li>
              </ul>
            </nav>
          </section>
          <Newsletter />
        </div>
      </div>
    </Layout>
  );
}

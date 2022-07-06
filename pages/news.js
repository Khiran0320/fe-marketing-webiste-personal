import Layout from "@components/layout";
import Newsletter from "@components/newsletter";
import Breadcrumb from "@fragments/breadcrumb";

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
                <h1 className="mb-2 mb-md-0">News</h1>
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
                <div className="col-sm-4 position-relative bg-position-center bg-repeat-0 bg-size-cover greyscale" style={{ backgroundImage: "url(https://img.freepik.com/free-photo/wooden-table-product-background_53876-89448.jpg?w=1380&t=st=1657101961~exp=1657102561~hmac=290012ad534d2c0b571784f51ac60538d31ac97d8bd7a86d6ab815caf38b0dd8)", minHeight: "15rem" }}>
                  <a href="https://investors.fineqia.com/2022-04-05-Fineqia-Announces-Votes-at-Its-2022-Annual-General-Meeting" className="position-absolute top-0 start-0 w-100 h-100" aria-label="Read more"></a>
                  <a href="#" className="btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3" data-bs-toggle="tooltip" data-bs-placement="left" title="Read later">
                    <i className="bx bx-bookmark"></i>
                  </a>
                </div>
                <div className="col-sm-8">
                  <div className="card-body">
                    <div className="d-flex align-items-center mb-3">
                      <a href="#" className="badge fs-sm text-nav bg-secondary text-decoration-none">
                        Company News
                      </a>
                      <span className="fs-sm text-muted border-start ps-3 ms-3">Apr 5, 2022</span>
                    </div>
                    <h3 className="h4">
                      <a href="https://investors.fineqia.com/2022-04-05-Fineqia-Announces-Votes-at-Its-2022-Annual-General-Meeting">Fineqia Announces Votes at Its 2022 Annual General Meeting</a>
                    </h3>
                    <p>LONDON, April 5, 2022 /CNW/ - Fineqia International Inc. (the &quot;Company&quot; or &quot;Fineqia&quot;) (CSE: FNQ) is pleased to announce the voting results of its Annual General Meeting (the &quot;AGM&quot; or &quot;Meeting&quot;) held on March 31, 2022. A total of 503,075,098 common shares denoting 55.88% of the issued shares of the Company were represented at the Meeting.</p>
                    {/* <hr className="my-4" /> */}
                    {/* <div className="d-flex align-items-center justify-content-between">
                      <a href="" className="d-flex align-items-center fw-bold text-dark text-decoration-none me-3">
                        <Image src="/assets/img/avatar/01.jpg" className="rounded-circle me-3" width="48" height="48" alt="Avatar" />
                        Jerome Bell
                      </a>
                    </div> */}
                  </div>
                </div>
              </div>
            </article>

            <article className="card border-0 shadow-sm overflow-hidden mb-4">
              <div className="row g-0">
                <div className="col-sm-4 position-relative bg-position-center bg-repeat-0 bg-size-cover greyscale" style={{ backgroundImage: "url(https://img.freepik.com/free-photo/group-diverse-people-having-business-meeting_53876-25060.jpg?w=1380&t=st=1657102032~exp=1657102632~hmac=f573190191e9b4c824e36ac07aa37dc775757e1c73a15650f496e8cc46c37547)", minHeight: "15rem" }}>
                  <a href="https://investors.fineqia.com/2022-03-16-Fineqia-International-Joins-the-Global-Blockchain-Business-Council" className="position-absolute top-0 start-0 w-100 h-100" aria-label="Read more"></a>
                  <a href="#" className="btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3" data-bs-toggle="tooltip" data-bs-placement="left" title="Read later">
                    <i className="bx bx-bookmark"></i>
                  </a>
                </div>
                <div className="col-sm-8">
                  <div className="card-body">
                    <div className="d-flex align-items-center mb-3">
                      <a href="#" className="badge fs-sm text-nav bg-secondary text-decoration-none">
                        Company News
                      </a>
                      <span className="fs-sm text-muted border-start ps-3 ms-3">Mar 16, 2022</span>
                    </div>
                    <h3 className="h4">
                      <a href="https://investors.fineqia.com/2022-03-16-Fineqia-International-Joins-the-Global-Blockchain-Business-Council">Fineqia International Joins the Global Blockchain Business Council</a>
                    </h3>
                    <p>LONDON, March 16, 2022 /CNW/ - Fineqia International Inc. (the &quot;Company&quot; or &quot;Fineqia&quot;) (CSE: FNQ) (OTC: FNQQF) (Frankfurt: FNQA) joins the Global Blockchain Business Council (GBBC), a global industry non-profit organisation for the development and advocacy of blockchain technology towards the future of the growing digital economy.</p>
                  </div>
                </div>
              </div>
            </article>

            {/* <nav aria-label="Page navigation example">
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
            </nav> */}
          </section>
          <Newsletter />
        </div>
      </div>
    </Layout>
  );
}

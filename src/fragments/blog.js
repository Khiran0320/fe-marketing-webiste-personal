/* eslint-disable @next/next/no-img-element */
import Image from "next/image";

export default function BlogFragment() {
  return (
    <section className="container mb-5 py-lg-5">
      <h2 className="h1 mb-4 pb-3 text-center">Latest From Our Blog</h2>
      <div className="row">
        <div className="col-lg-5 col-12 mb-lg-0 mb-4">
          {/* Article */}
          <article className="card h-100 border-0 shadow-sm">
            <div className="position-relative">
              <a href="https://investors.fineqia.com/2022-04-05-Fineqia-Announces-Votes-at-Its-2022-Annual-General-Meeting" className="position-absolute top-0 start-0 w-100 h-100" aria-label="Read more"></a>
              <a href="#" className="btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3" data-bs-toggle="tooltip" data-bs-placement="left" title="Read later">
                <i className="bx bx-bookmark"></i>
              </a>
              <Image src="https://img.freepik.com/free-photo/wooden-table-product-background_53876-89448.jpg?w=1380&t=st=1657101961~exp=1657102561~hmac=290012ad534d2c0b571784f51ac60538d31ac97d8bd7a86d6ab815caf38b0dd8" layout="responsive" width="450" height="250" className="card-img-top" alt="Image" />
            </div>
            <div className="card-body pb-4">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <a href="#" className="badge fs-sm text-nav bg-secondary text-decoration-none">
                  Company News
                </a>
                <span className="fs-sm text-muted">APR 5, 2022</span>
              </div>
              <h3 className="h5 mb-0">
                <a href="https://investors.fineqia.com/2022-04-05-Fineqia-Announces-Votes-at-Its-2022-Annual-General-Meeting">Fineqia Announces Votes at Its 2022 Annual General Meeting</a>
              </h3>
            </div>
            {/* <div className="card-footer py-4">
              <div className="d-inline-flex align-items-center position-relative me-3">
                <img src="assets/img/avatar/10.jpg" className="rounded-circle me-3" width="48" height="48" alt="Avatar" />
                <div>
                  <a href="#" className="nav-link p-0 fw-bold text-decoration-none stretched-link">
                    Jerome Bell
                  </a>
                  <span className="fs-sm text-muted">Marketing Specialist</span>
                </div>
              </div>
            </div> */}
          </article>
        </div>
        <div className="col">
          {/* Article */}
          <article className="card border-0 shadow-sm overflow-hidden mb-4">
            <div className="row g-0">
              <div className="col-sm-5 position-relative bg-position-center bg-repeat-0 bg-size-cover greyscale" style={{ backgroundImage: "url(https://img.freepik.com/free-photo/group-diverse-people-having-business-meeting_53876-25060.jpg?w=1380&t=st=1657102032~exp=1657102632~hmac=f573190191e9b4c824e36ac07aa37dc775757e1c73a15650f496e8cc46c37547)", minHeight: "15rem" }}>
                <a href="https://investors.fineqia.com/2022-03-16-Fineqia-International-Joins-the-Global-Blockchain-Business-Council" className="position-absolute top-0 start-0 w-100 h-100" aria-label="Read more"></a>
                <a href="#" className="btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3" data-bs-toggle="tooltip" data-bs-placement="left" title="Read later">
                  <i className="bx bx-bookmark"></i>
                </a>
              </div>
              <div className="col-sm-7">
                <div className="card-body">
                  <div className="d-flex align-items-center mb-3">
                    <a href="#" className="badge fs-sm text-nav bg-secondary text-decoration-none">
                      Company News
                    </a>
                    <span className="fs-sm text-muted border-start ps-3 ms-3">MAR 16, 2022</span>
                  </div>
                  <h3 className="h5">
                    <a href="https://investors.fineqia.com/2022-03-16-Fineqia-International-Joins-the-Global-Blockchain-Business-Council">Fineqia International Joins the Global Blockchain Business Council</a>
                  </h3>
                </div>
              </div>
            </div>
          </article>

          {/* Article */}
          <article className="card border-0 shadow-sm overflow-hidden">
            <div className="row g-0">
              <div className="col-sm-5 position-relative bg-position-center bg-repeat-0 bg-size-cover greyscale" style={{ backgroundImage: "url(https://img.freepik.com/free-photo/still-life-assortment-with-cryptocurrency_23-2149102072.jpg?w=1380&t=st=1657102085~exp=1657102685~hmac=7839e3e809d09a749bfcdeb50ef6bc45e35c2f6c7d2051fdcbcd37e9957aba86)", minHeight: "15rem" }}>
                <a href="https://investors.fineqia.com/2022-03-08-Fineqia-Makes-Second-Investment-Into-Blockchain-Company-Nivaura" className="position-absolute top-0 start-0 w-100 h-100" aria-label="Read more"></a>
                <a href="#" className="btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3" data-bs-toggle="tooltip" data-bs-placement="left" title="Read later">
                  <i className="bx bx-bookmark"></i>
                </a>
              </div>
              <div className="col-sm-7">
                <div className="card-body">
                  <div className="d-flex align-items-center mb-3">
                    <a href="#" className="badge fs-sm text-nav bg-secondary text-decoration-none">
                      Company News
                    </a>
                    <span className="fs-sm text-muted border-start ps-3 ms-3">March 8, 2022</span>
                  </div>
                  <h3 className="h5">
                    <a href="https://investors.fineqia.com/2022-03-08-Fineqia-Makes-Second-Investment-Into-Blockchain-Company-Nivaura">Fineqia Makes Second Investment Into Blockchain Company Nivaura</a>
                  </h3>
                </div>
              </div>
            </div>
          </article>
        </div>
        {/* <div className="col-12 mt-4 pt-lg-4 pt-3 text-center">
          <a href="blog-grid-no-sidebar.html" className="btn btn-lg btn-outline-primary w-sm-auto w-100">
            More blog posts
          </a>
        </div> */}
      </div>
    </section>
  );
}

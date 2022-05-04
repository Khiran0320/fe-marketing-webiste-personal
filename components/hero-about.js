/* eslint-disable @next/next/no-img-element */
import Breadcrumb from "../fragments/breadcrumb";

export default function HeroAbout() {
  return (
    <>
      <section className="position-relative pt-5">
        {/* Background */}
        <div className="position-absolute top-0 start-0 w-100 bg-position-bottom-center bg-size-cover bg-repeat-0" style={{ backgroundImage: "url(assets/img/about/hero-bg.svg)" }}>
          <div className="d-lg-none" style={{ height: "960px" }}></div>
          <div className="d-none d-lg-block" style={{ height: "768px" }}></div>
        </div>

        {/* Content */}
        <div className="container position-relative zindex-5 pt-5 px-3">
          <div className="row">
            <div className="col-lg-6">
              <Breadcrumb />

              <h1 className="pb-2 pb-md-3">About Fineqia</h1>
              <p className="fs-xl pb-4 mb-1 mb-md-2 mb-lg-3" style={{ maxWidth: "526px" }}>
                Fineqia International is a listed Canadian company with its operational centre in London, UK. Its stock is quoted on the Canadian Securities Exchange (CSE) in Toronto. Its activities include managing a growing portfolio of blockchain, fintech and cryptocurrency technology investments worldwide, which are part of an ambitious plan to build a unique business centered on digital asset management.
              </p>
              <div className="row row-cols-3 pt-4 pt-md-5 mt-2 mt-xl-4">
                <div className="col">
                  <h3 className="h2 mb-2">2,480</h3>
                  <p className="mb-0">
                    <strong>Remote</strong> Sales Experts
                  </p>
                </div>
                <div className="col">
                  <h3 className="h2 mb-2">760</h3>
                  <p className="mb-0">
                    <strong>New Clients</strong> per Month
                  </p>
                </div>
                <div className="col">
                  <h3 className="h2 mb-2">1,200</h3>
                  <p className="mb-0">
                    <strong>Requests</strong> per Week
                  </p>
                </div>
              </div>
            </div>
            {/* Images */}
            <div className="col-lg-6 mt-xl-3 pt-5 pt-lg-4">
              <div className="row row-cols-2 gx-3 gx-lg-4">
                <div className="col pt-lg-5 mt-lg-1">
                  <img src="assets/img/about/hero/01.jpg" className="d-block rounded-3 mb-3 mb-lg-4" alt="Image" />
                  <img src="assets/img/about/hero/02.jpg" className="d-block rounded-3" alt="Image" />
                </div>
                <div className="col">
                  <img src="assets/img/about/hero/03.jpg" className="d-block rounded-3 mb-3 mb-lg-4" alt="Image" />
                  <img src="assets/img/about/hero/04.jpg" className="d-block rounded-3" alt="Image" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

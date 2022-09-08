import ContactCTA from "@components/contact-cta";
import Layout from "@components/layout";
import SocialMedia from "@components/social";
import Breadcrumb from "../fragments/breadcrumb";

export default function Advisory() {
  return (
    <Layout darkModeFooter={true} className="position-relative">
      <div className="position-absolute top-0 bottom-0 end-0 vw-100 w-100 bg-position-bottom-center bg-size-cover bg-repeat-0" style={{ filter: "grayscale(1)", backgroundImage: "url(assets/img/Fineqia_Abstract_Widescreen_3.png)" }}>
        <div className="d-lg-none" style={{ height: "960px" }}></div>
        <div className="d-none d-lg-block" style={{ height: "768px" }}></div>
      </div>
      <div className="position-relative pt-5">
        <div className="container position-relative zindex-5 pt-5 px-3">
          <Breadcrumb />
          <div style={{ marginTop: "-50px" }}>
            <section className="container py-5 my-md-3 my-lg-5">
              <div className="row row-cols-1 row-cols-sm-2 row-cols-md-4 row-cols-lg-4 g-4">
                {/* Member */}
                <div className="col">
                  <div className="card card-hover border-0 bg-transparent w-100 h-100">
                    <div className="position-relative">
                      <img src="https://images.squarespace-cdn.com/content/v1/5c3f283ae17ba3f0664c3bfa/1548853628700-T1K2VK2UMBPLVRATOCNF/Andrew+Martin.png" className="rounded-3 team-avatar-image" />
                      <div className="card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3">
                        <span className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25 rounded-3"></span>
                      </div>
                    </div>
                    <div className="card-body text-center p-3">
                      <h3 className="fs-lg fw-semibold pt-1 mb-2">Dinesh Dhamija</h3>
                    </div>
                  </div>
                </div>

                {/* Member */}
                <div className="col">
                  <div className="card card-hover border-0 bg-transparent w-100 h-100">
                    <div className="position-relative">
                      <img src="https://images.squarespace-cdn.com/content/v1/5c3f283ae17ba3f0664c3bfa/1548853718377-CM034ZND2CZ7BNR1Q19I/Julian+Costley.jpg" className="rounded-3 team-avatar-image" />{" "}
                      <div className="card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3">
                        <span className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25 rounded-3"></span>
                      </div>
                    </div>
                    <div className="card-body text-center p-3">
                      <h3 className="fs-lg fw-semibold pt-1 mb-2">Julian Costley</h3>
                    </div>
                  </div>
                </div>

                {/* Member */}
                <div className="col">
                  <div className="card card-hover border-0 bg-transparent w-100 h-100">
                    <div className="position-relative">
                      <img src="https://images.squarespace-cdn.com/content/v1/5c3f283ae17ba3f0664c3bfa/1548855959004-50BGWNYXXFXB4FOXGLBW/Dr.+Tryggvi+Thor+Herbertsson.jpg" className="rounded-3 team-avatar-image" />
                      <div className="card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3">
                        <span className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25 rounded-3"></span>
                      </div>
                    </div>
                    <div className="card-body text-center p-3">
                      <h3 className="fs-lg fw-semibold pt-1 mb-2">Dr. Tryggvi Thor Herbertsson</h3>
                    </div>
                  </div>
                </div>

                {/* Member */}
                <div className="col">
                  <div className="card card-hover border-0 bg-transparent w-100 h-100">
                    <div className="position-relative">
                      <img src="https://images.squarespace-cdn.com/content/v1/5c3f283ae17ba3f0664c3bfa/1548856118690-RD0HEDQHE5O6MWZUXMCP/Warwick+Hill.jpg" className="rounded-3 team-avatar-image" />
                      <div className="card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3">
                        <span className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25 rounded-3"></span>
                      </div>
                    </div>
                    <div className="card-body text-center p-3">
                      <h3 className="fs-lg fw-semibold pt-1 mb-2">Warwick Hill</h3>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
          <ContactCTA />
          <SocialMedia />
        </div>
      </div>
    </Layout>
  );
}

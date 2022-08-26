import ContactCTA from "@components/contact-cta";
import Layout from "@components/layout";
import SocialMedia from "@components/social";
import Breadcrumb from "../fragments/breadcrumb";

export default function Board() {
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
              <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-3 g-4">
                {/* Member */}
                <div className="col">
                  <div className="card card-hover border-0 bg-transparent">
                    <div className="position-relative">
                      <img src="/assets/team/martin.png" className="rounded-3 team-avatar-image" />{" "}
                      <div className="card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3">
                        <span className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25 rounded-3"></span>
                        {/* <div className="position-relative d-flex zindex-2">
                  <a href="#" className="btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2">
                    <i className="bx bxl-facebook"></i>
                  </a>
                  <a href="#" className="btn btn-icon btn-secondary btn-linkedin btn-sm bg-white me-2">
                    <i className="bx bxl-linkedin"></i>
                  </a>
                  <a href="#" className="btn btn-icon btn-secondary btn-twitter btn-sm bg-white">
                    <i className="bx bxl-twitter"></i>
                  </a>
                </div> */}
                      </div>
                    </div>
                    <div className="card-body text-center p-3">
                      <h3 className="fs-lg fw-semibold pt-1 mb-2">Martin Graham</h3>
                      <p className="fs-sm mb-0">Chairman </p>
                    </div>
                  </div>
                </div>
                {/* Member */}
                <div className="col">
                  <div className="card card-hover border-0 bg-transparent">
                    <div className="position-relative">
                      <img src="/assets/team/bundeep.png" className="rounded-3 team-avatar-image" />
                      <div className="card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3">
                        <span className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25 rounded-3"></span>
                        {/* <div className="position-relative d-flex zindex-2">
                  <a href="#" className="btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2">
                    <i className="bx bxl-facebook"></i>
                  </a>
                  <a href="#" className="btn btn-icon btn-secondary btn-linkedin btn-sm bg-white me-2">
                    <i className="bx bxl-linkedin"></i>
                  </a>
                  <a href="#" className="btn btn-icon btn-secondary btn-twitter btn-sm bg-white">
                    <i className="bx bxl-twitter"></i>
                  </a>
                </div> */}
                      </div>
                    </div>
                    <div className="card-body text-center p-3">
                      <h3 className="fs-lg fw-semibold pt-1 mb-2">Bundeep Singh Rangar</h3>
                      <p className="fs-sm mb-0">Board Member</p>
                    </div>
                  </div>
                </div>

                {/* Member */}
                <div className="col">
                  <div className="card card-hover border-0 bg-transparent">
                    <div className="position-relative">
                      <img src="/assets/team/cheryl.png" className="rounded-3 team-avatar-image" />
                      <div className="card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3">
                        <span className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25 rounded-3"></span>
                        {/* <div className="position-relative d-flex zindex-2">
                  <a href="#" className="btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2">
                    <i className="bx bxl-facebook"></i>
                  </a>
                  <a href="#" className="btn btn-icon btn-secondary btn-twitter btn-sm bg-white me-2">
                    <i className="bx bxl-twitter"></i>
                  </a>
                  <a href="#" className="btn btn-icon btn-secondary btn-linkedin btn-sm bg-white">
                    <i className="bx bxl-linkedin"></i>
                  </a>
                </div> */}
                      </div>
                    </div>
                    <div className="card-body text-center p-3">
                      <h3 className="fs-lg fw-semibold pt-1 mb-2">Cheryl Kong</h3>
                      <p className="fs-sm mb-0">Board Member</p>
                    </div>
                  </div>
                </div>
                {/* Member */}
                <div className="col">
                  <div className="card card-hover border-0 bg-transparent">
                    <div className="position-relative">
                      <img src="https://images.squarespace-cdn.com/content/v1/5c3f283ae17ba3f0664c3bfa/5933a1e1-c9f4-4ee6-844a-8fe45fa5ac75/fineqia+brij.jpg?format=500w" className="rounded-3 team-avatar-image" />
                      <div className="card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3">
                        <span className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25 rounded-3"></span>
                        {/* <div className="position-relative d-flex zindex-2">
                  <a href="#" className="btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2">
                    <i className="bx bxl-facebook"></i>
                  </a>
                  <a href="#" className="btn btn-icon btn-secondary btn-dribbble btn-sm bg-white me-2">
                    <i className="bx bxl-dribbble"></i>
                  </a>
                  <a href="#" className="btn btn-icon btn-secondary btn-linkedin btn-sm bg-white">
                    <i className="bx bxl-linkedin"></i>
                  </a>
                </div> */}
                      </div>
                    </div>
                    <div className="card-body text-center p-3">
                      <h3 className="fs-lg fw-semibold pt-1 mb-2">Brij Chadda</h3>
                      <p className="fs-sm mb-0">Non Executive Director</p>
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

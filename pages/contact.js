import Layout from "../components/layout";
import Breadcrumb from "../fragments/breadcrumb";

export default function About() {
  return (
    <Layout darkModeFooter={true}>
      <div className="position-relative pt-5">
        <div className="container position-relative zindex-5 pt-5 px-3">
          <Breadcrumb />
          <h1 className="pb-3 pb-lg-4">Contact Us</h1>
          <div className="row pb-5 mb-md-2 mb-lg-4 mb-xl-5">
            <div className="col-xl-5 col-md-6 mb-4 mb-md-0">
              <div className="card card-hover mb-3">
                <div className="card-body d-flex align-items-start">
                  <i className="bx bx-envelope fs-3 bg-secondary text-primary d-inline-block rounded-circle p-3"></i>
                  <div className="ps-4">
                    <h3 className="h4 pb-1 mb-2">Email us</h3>
                    <p className="pb-1 mb-2">Please feel free to drop us a line. We will respond as soon as possible.</p>
                    <a href="mailto:silicon@example.com" className="btn btn-link stretched-link fs-base px-0">
                      Leave a message
                      <i className="bx bx-right-arrow-alt fs-4 ms-1"></i>
                    </a>
                  </div>
                </div>
              </div>
              <div className="card card-hover mb-3">
                <div className="card-body d-flex align-items-start">
                  <i className="bx bx-phone-call fs-3 bg-secondary text-primary d-inline-block rounded-circle p-3"></i>
                  <div className="ps-4">
                    <h3 className="h4 pb-1 mb-2">Call any time</h3>
                    <p className="pb-1 mb-2">If you need immediate assistance feel free to call us any time.</p>
                    <a href="tel:4065550120" className="btn btn-link stretched-link fs-base px-0">
                      (406) 555-0120
                    </a>
                  </div>
                </div>
              </div>
              <div className="card card-hover">
                <div className="card-body d-flex align-items-start">
                  <i className="bx bx-map fs-3 bg-secondary text-primary d-inline-block rounded-circle p-3"></i>
                  <div className="ps-4">
                    <h3 className="h4 pb-1 mb-2">Our Office</h3>
                    <p className="pb-1 mb-2">Suite 760 - 777 Hornby Street, Vancouver, BC V6Z 1S4, Canada</p>
                    <a href="#" className="btn btn-link stretched-link fs-base px-0">
                      Get directions
                      <i className="bx bx-right-arrow-alt fs-4 ms-1"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-6 offset-xl-1">
              <div className="d-flex flex-column h-100 shadow-sm rounded-3 overflow-hidden">
                <iframe className="d-block h-100" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2602.6452140698143!2d-123.12383504863458!3d49.28311957855908!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x54867180299bf13d%3A0xe7c9cd304ba8f78c!2s777%20Hornby%20St%20%23760%2C%20Vancouver%2C%20BC%20V6Z%201S4%2C%20Kanada!5e0!3m2!1spl!2spl!4v1651663851788!5m2!1spl!2spl" style={{ border: 0, minHeight: "300px" }} allowFullScreen="" loading="lazy"></iframe>
              </div>
            </div>
          </div>

          <div className="bg-secondary rounded-3 py-5 px-3 px-sm-0 mb-xl-4">
            <form className="needs-validation row justify-content-center py-lg-3 py-xl-4" noValidate>
              <div className="col-xl-8 col-lg-9 col-md-10 col-sm-11">
                <h2 className="h1 pb-lg-1 mb-4">Leave Us a Message</h2>
                <p className="fs-lg text-muted pb-lg-1 mb-4">Have a project in mind? To request a quote contact us directly or fill out the form and let us know how we can help.</p>
                <div className="row">
                  <div className="col-sm-6 mb-4">
                    <label htmlFor="name" className="form-label fs-base">
                      Full name
                    </label>
                    <input type="text" id="name" className="form-control form-control-lg" required />
                    <div className="invalid-feedback">Please enter your name!</div>
                  </div>
                  <div className="col-sm-6 mb-4">
                    <label htmlFor="email" className="form-label fs-base">
                      Email address
                    </label>
                    <input type="email" id="email" className="form-control form-control-lg" required />
                    <div className="invalid-feedback">Please provide a valid email address!</div>
                  </div>
                  <div className="col-12 mb-4">
                    <label htmlFor="message" className="form-label fs-base">
                      Message
                    </label>
                    <textarea id="message" className="form-control form-control-lg" rows="4" required></textarea>
                    <div className="invalid-feedback">Please write your message!</div>
                  </div>
                </div>
                <div className="form-check mb-4">
                  <input type="checkbox" id="terms" className="form-check-input" required />
                  <label htmlFor="terms" className="form-check-label fs-base">
                    I agree to the <a href="#">Terms &amp; Conditions</a>
                  </label>
                </div>
                <button type="submit" className="btn btn-primary btn-lg shadow-primary">
                  Send message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
}

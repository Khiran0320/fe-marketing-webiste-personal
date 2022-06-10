export default function ContactForm() {
  return (
    <section className="position-relative pt-2 pt-lg-0 pb-5">
      <div className="container position-relative zindex-5 pb-2 pb-md-4 pb-lg-5">
        <div className="row justify-content-center text-center pt-xl-2 pb-4 mb-1 mb-lg-3">
          <div className="col-xl-6 col-lg-7 col-md-8 col-sm-11">
            <h2 className="mb-4">Let&apos;s Change the Game Together</h2>
            <p className="text-muted mb-0">Like what you have seen? Let’s get started. Just fill in a few details and we will get in touch as soon as possible.</p>
          </div>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-8 col-md-10">
            <form className="row needs-validation" noValidate>
              <div className="col-sm-6 mb-4">
                <label htmlFor="fn" className="form-label">
                  First name
                </label>
                <input type="text" id="fn" className="form-control" required />
                <div className="invalid-feedback">Please, enter your first name!</div>
              </div>
              <div className="col-sm-6 mb-4">
                <label htmlFor="ln" className="form-label">
                  Last name
                </label>
                <input type="text" id="ln" className="form-control" required />
                <div className="invalid-feedback">Please, enter your last name!</div>
              </div>
              <div className="col-sm-6 mb-4">
                <label htmlFor="email" className="form-label">
                  Email address
                </label>
                <input type="email" id="email" className="form-control" required />
                <div className="invalid-feedback">Please, provide a valid email address!</div>
              </div>
              <div className="col-sm-6 mb-4">
                <label htmlFor="phone" className="form-label">
                  Phone
                </label>
                <input type="text" id="phone" className="form-control" data-format="custom" data-delimiter="-" data-blocks="2 3 3" data-numeral="8" placeholder="00-000-000" />
              </div>
              <div className="col-sm-6 mb-4">
                <label htmlFor="city" className="form-label">
                  City
                </label>
                <select id="city" className="form-select" required>
                  <option value="" disabled>
                    Choose city
                  </option>
                  <option value="Boston">Boston</option>
                  <option value="Chicago">Chicago</option>
                  <option value="Los Angeles">Los Angeles</option>
                  <option value="Miami">Miami</option>
                  <option value="New York">New York</option>
                  <option value="Philadelphia">Philadelphia</option>
                </select>
                <div className="invalid-feedback">Please, choose your city!</div>
              </div>
              <div className="col-sm-6 mb-4">
                <label htmlFor="company" className="form-label">
                  Your company
                </label>
                <input type="text" id="company" className="form-control" />
              </div>
              <div className="col-sm-6 mb-4">
                <label htmlFor="position" className="form-label">
                  Your position
                </label>
                <select id="position" className="form-select">
                  <option value="Owner">Owner</option>
                  <option value="CEO">CEO</option>
                  <option value="Manager">Manager</option>
                  <option value="Accountant">Accountant</option>
                </select>
              </div>
              <div className="col-sm-6 mb-4">
                <label htmlFor="people" className="form-label">
                  People in company
                </label>
                <select id="people" className="form-select">
                  <option value="0-10">0-10</option>
                  <option value="10-25">10-25</option>
                  <option value="25-50">25-50</option>
                  <option value="50-100">50-100</option>
                </select>
              </div>
              <div className="col-12 mb-4">
                <label htmlFor="message" className="form-label">
                  Message
                </label>
                <textarea id="message" className="form-control" rows="4" required></textarea>
                <div className="invalid-feedback">Please, enter your message!</div>
              </div>
              <div className="col-12 text-center pt-2 pt-md-3 pt-lg-4">
                <button type="submit" className="btn btn-primary shadow-primary btn-lg">
                  Send a request
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

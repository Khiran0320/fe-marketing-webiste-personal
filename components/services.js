/* eslint-disable @next/next/no-img-element */
export default function Services() {
  return (
    <section className="container mb-5 pb-2 pb-md-4 pb-lg-5">
      <div className="card border-0 bg-secondary p-md-5 px-sm-2 pt-4 pb-3">
        <div className="card-body mx-auto" style={{ maxWidth: "860px" }}>
          <h2 className="h1 mb-4 text-center">Our Portfolio</h2>
          {/* <p className="mb-4 pb-3 fs-lg text-center text-muted">We fully understand your business. If you need to update something, we are more than happy to help you with the services we are providing.</p> */}

          {/* Accordion: Alternative style */}
          <div className="accordion" id="accordion-services">
            {/* Item */}
            <div className="accordion-item border-0 rounded-3 shadow-sm mb-3">
              <h3 className="accordion-header" id="heading-1">
                <button className="accordion-button fs-xl shadow-none rounded-3" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-1" aria-expanded="true" aria-controls="collapse-1">
                  Wave Financial
                </button>
              </h3>
              <div className="accordion-collapse collapse show" id="collapse-1" aria-labelledby="heading-1" data-bs-parent="#accordion-services">
                <div className="accordion-body pt-0">
                  <div className="d-flex flex-md-row flex-column align-items-md-center">
                    <img src="https://avatars.githubusercontent.com/u/779298?s=280&v=4" width="200" height="200" alt="Digital Marketing" className="me-md-4 mb-md-0 mb-3" />
                    <div className="ps-md-3">
                      <p className="mb-0">Wave Financial is a Limited Liability Company (LLC) and a leading diversified digital asset management company. Offering early-stage investment, treasury management and asset management strategies & indices to further the growth of the digital asset ecosystem. They are the first asset management company to have created a template issuing private funds which retain most of the attributes of exchange-traded funds (ETFs) whilst removing the largest barriers of crypto investing.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Item */}
            <div className="accordion-item border-0 rounded-3 shadow-sm mb-3">
              <h3 className="accordion-header" id="heading-2">
                <button className="accordion-button fs-xl shadow-none rounded-3 collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-2" aria-expanded="true" aria-controls="collapse-2">
                  IDEO CoLab Ventures
                </button>
              </h3>
              <div className="accordion-collapse collapse" id="collapse-2" aria-labelledby="heading-2" data-bs-parent="#accordion-services">
                <div className="accordion-body pt-0">
                  <div className="d-flex flex-md-row flex-column align-items-md-center">
                    <img src="https://pbs.twimg.com/profile_images/1387856636019044354/dtCjdKx0_400x400.jpg" width="200" height="200" alt="Web Development" className="me-md-4 mb-md-0 mb-3" />
                    <div className="ps-md-3">
                      <p className="mb-0">Along with Fineqia, the fund is backed by global design company IDEO known for iconic designs such as Apple&apos;s first computer mouse and for tackling complex challenges across business, social, and government sectors, Avanta Ventures (the venture capital arm of CSAA Insurance Group), Korea&apos;s GS Group, and other institutional investors, as well as executives from IDEO, Coinbase, Twitter and Fortress, among those from other tech companies and financial institutions.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Item */}
            <div className="accordion-item border-0 rounded-3 shadow-sm mb-3">
              <h3 className="accordion-header" id="heading-3">
                <button className="accordion-button fs-xl shadow-none rounded-3 collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-3" aria-expanded="true" aria-controls="collapse-3">
                  Nivaura Ltd
                </button>
              </h3>
              <div className="accordion-collapse collapse" id="collapse-3" aria-labelledby="heading-3" data-bs-parent="#accordion-services">
                <div className="accordion-body pt-0">
                  <div className="d-flex flex-md-row flex-column align-items-md-center">
                    <img src="https://res.cloudinary.com/crunchbase-production/image/upload/c_lpad,h_256,w_256,f_auto,q_auto:eco,dpr_1/b0oouf0igfj6bitj1bw2" width="200" height="200" alt="Application Development" className="me-md-4 mb-md-0 mb-3" />
                    <div className="ps-md-3">
                      <p className="mb-0">Nivaura is a blockchain company building a new way for automated issuance of financial products under the auspices of the U.K. Financial Conduct Authority&apos;s &quot;sandbox&quot; regime. Their end-to-end system is capable of managing complexities such as onboarding, structuring and execution. The platform can also maintain control of asset administration/servicing to achieve truly vertical integration.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Item */}
            <div className="accordion-item border-0 rounded-3 shadow-sm mb-3">
              <h3 className="accordion-header" id="heading-4">
                <button className="accordion-button fs-xl shadow-none rounded-3 collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-4" aria-expanded="true" aria-controls="collapse-4">
                  Black Insurance
                </button>
              </h3>
              <div className="accordion-collapse collapse" id="collapse-4" aria-labelledby="heading-4" data-bs-parent="#accordion-services">
                <div className="accordion-body pt-0">
                  <div className="d-flex flex-md-row flex-column align-items-md-center">
                    <img src="https://scontent-frx5-1.xx.fbcdn.net/v/t1.6435-9/30727482_206703783260538_122921147967733760_n.png?_nc_cat=100&ccb=1-7&_nc_sid=09cbfe&_nc_ohc=pFHWfCVedIEAX90e2h9&_nc_ht=scontent-frx5-1.xx&oh=00_AT_cZWzpYoiicVjQIGLv4vYi-St5VUtSQymZ90Z7M4XdSA&oe=62C4DA94" width="200" height="200" alt="Strategy" className="me-md-4 mb-md-0 mb-3" />
                    <div className="ps-md-3">
                      <p className="mb-0">Black Insurance is a digital insurance company on blockchain. The platform connects insurance brokers directly with capital enabling them to launch their own virtual insurance companies. Thus removing the trusted third parties (Insurance Companies) from the value chain. The company has been in the insurance industry for over 18 years.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

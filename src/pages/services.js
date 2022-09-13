import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import Image from "next/image";

export default function Services() {
  return (
    <Layout darkModeFooter={true}>
      <div className="position-relative pt-5 hero-has-alert ">
        <div className="position-absolute top-0 bottom-0 start-0 w-100 bg-position-bottom-center bg-size-cover bg-repeat-0" style={{ opacity: "0.2", filter: "grayscale(1)", backgroundImage: "url(assets/img/Fineqia_Abstract_Widescreen_33.png)" }}>
          <div className="d-lg-none" style={{ height: "960px" }}></div>
          <div className="d-none d-lg-block" style={{ height: "768px" }}></div>
        </div>

        <div className="container position-relative zindex-5 pt-5 px-3">
          <Breadcrumb />
        </div>
        <h1 className="container pb-4 mt-n1 mt-lg-0">Services</h1>

        <section className="container mb-md-3 mb-lg-5 pb-5">
          <div className="row">
            <div className="col-md-6 pb-2 pb-md-0 mb-4 mb-md-0">
              <div className="pe-lg-5">
                <Image src="/assets/img/services/service01.jpg" width="510" height="462" className="rounded-3" alt="Image" />
              </div>
            </div>
            <div className="col-md-6">
              <h2 className="h3 mb-sm-4">Primary Investments</h2>
              {/* <div className="border rounded-3 mb-4 mb-lg-5"> */}
              <div className="row row-cols-1 row-cols-sm-1 g-0">
                <div className="col d-flex align-items-center">
                  <p>Fineqia makes investments in early and growth stage blockchain and crypto companies that are defining the future of finance and the next generation of the Internet (Web 3.0)</p>
                </div>
                {/*}
                  <div className="col d-flex align-items-center border-bottom p-3">
                    <Image src="/assets/img/services/icons/digital.svg" width="48" height="48" alt="Icon" />
                    <div className="ps-2 ms-1">
                      <h3 className="h6 mb-2">Asset management</h3>
                      <p className="fs-xs mb-0">Fineqia&apos;s new asset management function providers broader access to a unique investment products in crypto by creating a suite of European domiciled Exchange Traded Products (ETPs) that go beyond the current market. By being a later entrant Fineqia applies the learnings from early entrants by bringing institution grade benchmarks, sustainability focused, and yield bearing strategies to the exchange traded crypto space.​</p>
                    </div>
                  </div> 
                  */}
                {/* </div>  */}
              </div>
              {/* <div className="d-flex flex-column flex-sm-row">
                <a href="#" className="btn btn-outline-primary">
                  Learn more
                  <i className="bx bx-right-arrow-alt fs-xl ms-2 me-n1"></i>
                </a>
              </div> */}
            </div>
          </div>
        </section>

        <section className="container pt-2 pt-lg-3 mb-md-3 mb-lg-5 pb-5">
          <div className="row">
            <div className="col-md-6 order-md-2 pb-2 pb-md-0 mb-4 mb-md-0">
              <div className="ps-lg-5">
                <Image src="/assets/img/services/service02.jpg" width="510" height="462" className="rounded-3" alt="Image" />
              </div>
            </div>
            <div className="col-md-6 ordr-md-1">
              <h2 className="h3 mb-sm-4">Products</h2>
              <p>Fineqia provides a UK platform and associated services to support security issuances and manage administration of debt securities such as bonds. It acts as a broker bringing an issuing company&apos;s bonds to market, distributing and marketing such bonds, as well as transparently highlighting the risks and objectively outlining opportunities involved.</p>
              {/* <p>Fineqia captures the void in sustainable and institutional-grade crypto ETP products. It capitalises on three converging forces driving growth:</p> */}
              {/* <ul className="list-unstyled d-md-none d-xl-block pb-2 pb-md-3 mb-3">
                <li className="d-flex align-items-center mb-2">
                  <i className="bx bx-check lead text-primary me-2"></i>
                  Growing maturity of crypto currencies as an asset class;
                </li>
                <li className="d-flex align-items-center mb-2">
                  <i className="bx bx-check lead text-primary me-2"></i>
                  Greater investment in cryptos by financial institutions, and increased flow of funds into sustainable ESG products.
                </li>
                <li className="d-flex align-items-center">
                  <i className="bx bx-check lead text-primary me-2"></i>
                  Increased Flow of funds
                </li>
              </ul> */}

              {/* <div className="d-flex flex-column flex-sm-row">
                <a href="#" className="btn btn-outline-primary">
                  Learn more
                  <i className="bx bx-right-arrow-alt fs-xl ms-2 me-n1"></i>
                </a>
              </div> */}
            </div>
          </div>
        </section>

        {/* <Clients /> */}
        {/* <ContactForm /> */}
      </div>
    </Layout>
  );
}

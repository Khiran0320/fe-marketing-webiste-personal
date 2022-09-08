/* eslint-disable @next/next/no-img-element */
export default function Awards() {
  return (
    <section className="container mb-5 pb-2 pb-md-4 pb-lg-5">
      <div className="row gy-4 py-xl-2">
        <div className="col-md-4">
          <h2 className="mb-0 text-md-start text-center">Our Partners</h2>
        </div>
        <div className="col-lg-7 offset-lg-1 col-md-8">
          <div className="row row-cols-sm-4 row-cols-2 gy-4">
            <div className="col">
              <div className="position-relative text-center">
                <img src="https://mma.prnewswire.com/media/1767217/Fineqia_International_Inc__Fineqia_International_Joins_the_Globa.jpg" width="200" height="200" layout="responsive" alt="Webby" className="d-block mx-auto mb-3" />
              </div>
            </div>
            <div className="col">
              <div className="position-relative text-center">
                <img src="/assets/img/ftse-russell-seeklogo.com.svg" width="60" height="60" layout="responsive" alt="Awwwards" className="d-block mx-auto mb-3" />
                {/* <a href="#" className="text-body justify-content-center fs-sm stretched-link text-decoration-none">
                  3x website of the day
                </a> */}
              </div>
            </div>
            <div className="col">
              <div className="position-relative text-center">
                <img src="https://images.squarespace-cdn.com/content/v1/5cc86215ff05460001eac3fb/6092b985-bfd0-421e-84ef-aa70ad5a9772/Horizontal_Option_4.png?format=1500w" width="200" height="200" layout="responsive" alt="CSSDA" className="d-block mx-auto mb-3" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

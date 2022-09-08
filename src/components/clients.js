import Image from "next/image";

export default function Clients() {
  return (
    <section className="container pt-2 pt-lg-0 pb-5 mb-md-4 mb-lg-5">
      <h2 className="h1 text-center pb-3 pb-lg-4">Industries We Serve</h2>

      <ul className="nav nav-tabs flex-nowrap justify-content-lg-center overflow-auto pb-2 mb-3 mb-lg-4" role="tablist">
        <li className="nav-item" role="presentation">
          <button className="nav-link text-nowrap active" id="education-tab" data-bs-toggle="tab" data-bs-target="#education" type="button" role="tab" aria-controls="education" aria-selected="true">
            <i className="bx bxs-graduation fs-xl opacity-60 me-2"></i>
            Education
          </button>
        </li>
        <li className="nav-item" role="presentation">
          <button className="nav-link text-nowrap" id="ecommerce-tab" data-bs-toggle="tab" data-bs-target="#ecommerce" type="button" role="tab" aria-controls="ecommerce" aria-selected="false">
            <i className="bx bx-cart-alt fs-lg opacity-60 me-2"></i>
            E-Commerce
          </button>
        </li>
        <li className="nav-item" role="presentation">
          <button className="nav-link text-nowrap" id="sports-tab" data-bs-toggle="tab" data-bs-target="#sports" type="button" role="tab" aria-controls="sports" aria-selected="false">
            <i className="bx bx-run fs-xl opacity-60 me-2"></i>
            Sports
          </button>
        </li>
        <li className="nav-item" role="presentation">
          <button className="nav-link text-nowrap" id="construction-tab" data-bs-toggle="tab" data-bs-target="#construction" type="button" role="tab" aria-controls="construction" aria-selected="false">
            <i className="bx bx-paint-roll fs-lg opacity-60 me-2"></i>
            Construstion
          </button>
        </li>
        <li className="nav-item" role="presentation">
          <button className="nav-link text-nowrap" id="medicine-tab" data-bs-toggle="tab" data-bs-target="#medicine" type="button" role="tab" aria-controls="medicine" aria-selected="false">
            <i className="bx bx-plus-medical fs-bse opacity-60 me-2"></i>
            Medicine
          </button>
        </li>
        <li className="nav-item" role="presentation">
          <button className="nav-link text-nowrap" id="real-estate-tab" data-bs-toggle="tab" data-bs-target="#real-estate" type="button" role="tab" aria-controls="real-estate" aria-selected="false">
            <i className="bx bx-buildings fs-lg opacity-60 me-2"></i>
            Real Estate
          </button>
        </li>
        <li className="nav-item" role="presentation">
          <button className="nav-link text-nowrap" id="wellness-tab" data-bs-toggle="tab" data-bs-target="#wellness" type="button" role="tab" aria-controls="wellness" aria-selected="false">
            <i className="bx bx-spa fs-lg opacity-60 me-2"></i>
            Wellness
          </button>
        </li>
      </ul>

      <div className="tab-content bg-secondary rounded-3 py-4">
        <div className="tab-pane fade show active" id="education" role="tabpanel" aria-labelledby="education-tab">
          <div className="row align-items-center pt-3 pt-sm-4 pt-md-0 px-3 px-sm-4 px-lg-0">
            <div className="col-lg-4 col-md-5 offset-lg-1 text-center text-md-start">
              <h3 className="mb-lg-4">Education</h3>
              <p>Vestibulum nunc lectus auctor quis. Natoque lectus tortor lacus, eu. Nunc feugiat nisl maecenas nulla hac morbi. Vitae, donec facilisis sed nunc netus. Venenatis posuere faucibus enim est. Vel dignissim morbi blandit morbi tellus. Arcu ullamcorper quis enim.</p>
            </div>
            <div className="col-lg-6 col-md-7 mt-2 mb-3 mt-md-3">
              <Image src="/assets/img/services/industries/education.jpg" className="d-block rounded-3 my-lg-2 mx-auto me-md-0" width="558" height="342" alt="Image" />
            </div>
          </div>
        </div>

        <div className="tab-pane fade" id="ecommerce" role="tabpanel" aria-labelledby="ecommerce-tab">
          <div className="row align-items-center pt-3 pt-sm-4 pt-md-0 px-3 px-sm-4 px-lg-0">
            <div className="col-lg-4 col-md-5 offset-lg-1 text-center text-md-start">
              <h3 className="mb-lg-4">E-Commerce</h3>
              <p>Curabitur auctor quam ut iaculis suscipit. Morbi ullamcorper tellus eu purus dictum convallis. Duis posuere dui sit amet pellentesque malesuada. Morbi ultrices tortor ut diam molestie, vel pharetra lectus lacinia. Lorem ipsum dolor sit amet.</p>
            </div>
            <div className="col-lg-6 col-md-7 mt-2 mb-3 mt-md-3">
              <Image src="/assets/img/services/industries/ecommerce.jpg" className="d-block rounded-3 my-lg-2 mx-auto me-md-0" width="558" height="342" alt="Image" />
            </div>
          </div>
        </div>

        <div className="tab-pane fade" id="sports" role="tabpanel" aria-labelledby="sports-tab">
          <div className="row align-items-center pt-3 pt-sm-4 pt-md-0 px-3 px-sm-4 px-lg-0">
            <div className="col-lg-4 col-md-5 offset-lg-1 text-center text-md-start">
              <h3 className="mb-lg-4">Sports</h3>
              <p>Etiam vehicula commodo nunc, ut tincidunt risus aliquam sit amet. Vivamus ut velit ut odio malesuada tincidunt ut non eros. Curabitur vel quam varius, ullamcorper mi quis, ultrices eros. Nam eget mi ut diam elementum facilisis vehicula eget augue.</p>
            </div>
            <div className="col-lg-6 col-md-7 mt-2 mb-3 mt-md-3">
              <Image src="/assets/img/services/industries/sports.jpg" className="d-block rounded-3 my-lg-2 mx-auto me-md-0" width="558" height="342" alt="Image" />
            </div>
          </div>
        </div>

        <div className="tab-pane fade" id="construction" role="tabpanel" aria-labelledby="construction-tab">
          <div className="row align-items-center pt-3 pt-sm-4 pt-md-0 px-3 px-sm-4 px-lg-0">
            <div className="col-lg-4 col-md-5 offset-lg-1 text-center text-md-start">
              <h3 className="mb-lg-4">Construction</h3>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec luctus, nunc in iaculis vestibulum, nunc ex convallis est, ut viverra velit sapien ac erat. Vivamus aliquet mi tellus, vel viverra ex blandit sed. Sed blandit lobortis risus. Aliquam blandit cursus ex sed iaculis.</p>
            </div>
            <div className="col-lg-6 col-md-7 mt-2 mb-3 mt-md-3">
              <Image src="/assets/img/services/industries/construction.jpg" className="d-block rounded-3 my-lg-2 mx-auto me-md-0" width="558" height="342" alt="Image" />
            </div>
          </div>
        </div>

        <div className="tab-pane fade" id="medicine" role="tabpanel" aria-labelledby="medicine-tab">
          <div className="row align-items-center pt-3 pt-sm-4 pt-md-0 px-3 px-sm-4 px-lg-0">
            <div className="col-lg-4 col-md-5 offset-lg-1 text-center text-md-start">
              <h3 className="mb-lg-4">Medicine</h3>
              <p>In vel nulla ac enim pellentesque tristique vel non dui. Integer vulputate ex leo, in accumsan purus consectetur quis. Cras scelerisque orci vel dapibus volutpat. In et consectetur enim. Maecenas lobortis viverra tortor, quis fermentum sem volutpat sit amet.</p>
            </div>
            <div className="col-lg-6 col-md-7 mt-2 mb-3 mt-md-3">
              <Image src="/assets/img/services/industries/medicine.jpg" className="d-block rounded-3 my-lg-2 mx-auto me-md-0" width="558" height="342" alt="Image" />
            </div>
          </div>
        </div>

        <div className="tab-pane fade" id="real-estate" role="tabpanel" aria-labelledby="real-estate-tab">
          <div className="row align-items-center pt-3 pt-sm-4 pt-md-0 px-3 px-sm-4 px-lg-0">
            <div className="col-lg-4 col-md-5 offset-lg-1 text-center text-md-start">
              <h3 className="mb-lg-4">Real Estate</h3>
              <p>Donec consequat nibh at urna tincidunt tempor. Integer quis lobortis felis. Nulla id quam vestibulum, aliquam mauris vitae, auctor ex. Aliquam augue nulla, faucibus sed lacus ac, placerat elementum nisi. Curabitur enim nunc, dictum et accumsan.</p>
            </div>
            <div className="col-lg-6 col-md-7 mt-2 mb-3 mt-md-3">
              <Image src="/assets/img/services/industries/real-estate.jpg" className="d-block rounded-3 my-lg-2 mx-auto me-md-0" width="558" height="342" alt="Image" />
            </div>
          </div>
        </div>

        <div className="tab-pane fade" id="wellness" role="tabpanel" aria-labelledby="wellness-tab">
          <div className="row align-items-center pt-3 pt-sm-4 pt-md-0 px-3 px-sm-4 px-lg-0">
            <div className="col-lg-4 col-md-5 offset-lg-1 text-center text-md-start">
              <h3 className="mb-lg-4">Wellness</h3>
              <p>Morbi ullamcorper tellus eu purus dictum convallis. Duis posuere dui sit amet pellentesque malesuada. Morbi ultrices tortor ut diam molestie, vel pharetra lectus lacinia. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean varius lectus lectus.</p>
            </div>
            <div className="col-lg-6 col-md-7 mt-2 mb-3 mt-md-3">
              <Image src="/assets/img/services/industries/wellness.jpg" className="d-block rounded-3 my-lg-2 mx-auto me-md-0" width="558" height="342" alt="Image" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

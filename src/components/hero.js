// import content
import Link from "next/link";
export default function Hero({ content }) {
  const content_items = content.data.items[0].fields;

  return (
    <section style={{ backgroundImage: "url(assets/img/Fineqia_Abstract.png)", backgroundSize: "cover", backgroundPosition: "bottom" }} className="jarallax position-relative d-flex align-items-center min-vh-100 bg-light mb-5 py-lg-5 pt-5 hero-has-alert" data-jarallax data-img-position="0% 100%" data-speed="0.5">
      <div className="container position-relative zindex-5 py-5">
        <div className="row justify-content-md-start justify-content-center">
          <div className="col-md-12 col-sm-8 order-md-1 order-2 d-flex flex-column justify-content-between mt-4 pt-2 text-md-start text-center">
            <div className="mb-md-5 pb-xl-5 mb-4">
              {/* Text */}
              {/* <h1 className="display-2 mb-md-5 mb-3 pb-3">{fancy(content_items.title, content_items.titleColor, "text-gradient-primary")}</h1> */}
              <h1 className="display-1 mb-md-5 mb-3 pb-3 hero-big-text">
                Building the <span className="text-gradient-primary">digital</span> asset ecosystem
              </h1>
              <div className="d-md-flex align-items-md-start flex-sm-column gap-4">
                {/* <p className="d-lg-block d-none mb-0 col-8">Tap into unique opportunities in a growing worldwide crypto economy.</p> */}
                <Link href="/services">
                  <a className="btn btn-xl btn-primary flex-shrink-0 me-md-4 mb-md-0 mb-sm-4 mb-3">Find out more</a>
                </Link>
              </div>
            </div>
          </div>

          {/* Animated gfx */}
          <div className="col-sm-6 col-sm-6 col-9 order-md-2 order-1" style={{ filter: "grayscale(1)" }}>
            {/* <lottie-player className="mx-auto" src="assets/json/animation-digital-agency.json" background="transparent" speed="1" loop autoplay></lottie-player> */}
          </div>
        </div>
      </div>
    </section>
  );
}

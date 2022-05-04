/* eslint-disable @next/next/no-img-element */

import { useCallback, useRef, useState } from "react";
// Import Swiper
import { Pagination } from "swiper";
import "swiper/css";
import "swiper/css/pagination";
import { Swiper, SwiperSlide } from "swiper/react";

export default function Testimonials() {
  const sliderRef = useRef(null);
  const [isActiveTab, setIsActiveTab] = useState(0);

  const handlePrev = useCallback(() => {
    if (!sliderRef.current) return;
    sliderRef.current.swiper.slidePrev();
  }, []);

  const handleNext = useCallback(() => {
    if (!sliderRef.current) return;
    sliderRef.current.swiper.slideNext();
  }, []);

  return (
    <section className="container mb-5 pt-2 pb-3 py-md-4 py-lg-5 ">
      <h2 className="h1 pb-2 pb-lg-0 mb-4 mb-lg-5 text-center">What They Say About Us</h2>
      <div className="row">
        <div className="col-md-8">
          <div className="card border-0 shadow-sm p-4 p-xxl-5 mb-4 me-xxl-4">
            <div className="pb-4 mb-2">
              <span className="btn btn-icon btn-primary btn-lg shadow-primary pe-none">
                <i className="bx bxs-quote-left"></i>
              </span>
            </div>

            <div className="swiper mx-0 mb-md-n2 mb-xxl-n3">
              <Swiper
                onSlideChange={(slider) => {
                  setIsActiveTab(slider.activeIndex);
                }}
                modules={[Pagination]}
                ref={sliderRef}
                pagination={{
                  el: ".paginate",
                  type: "bullets",
                  bulletElement: "li",
                  clickable: true,
                  bulletClass: "page-link btn-icon btn-sm",
                  bulletActiveClass: "active",
                  renderBullet: function (index, className) {
                    return '<li class="page-item"><a class="' + className + '">' + (index + 1) + "</a></li>";
                  },
                }}
              >
                <SwiperSlide>
                  <div className="swiper-slide h-auto">
                    <figure className="card h-100 position-relative border-0 bg-transparent">
                      <blockquote className="card-body p-0 mb-0">
                        <p className="fs-lg mb-0">Dolor, a eget elementum, integer nulla volutpat, nunc, sit. Quam iaculis varius mauris magna sem. Egestas sed sed suscipit dolor faucibus dui imperdiet at eget. Tincidunt imperdiet quis hendrerit aliquam feugiat neque cras sed. Dictum quam integer volutpat tellus, faucibus platea. Pulvinar turpis proin faucibus at mauris. Sagittis gravida vitae porta enim, nulla arcu fermentum massa. Tortor ullamcorper lacus. Pellentesque lectus adipiscing aenean volutpat tortor habitant.</p>
                      </blockquote>
                      <figcaption className="card-footer border-0 d-sm-flex d-md-none w-100 pb-2">
                        <div className="d-flex align-items-center border-end-sm pe-sm-4 me-sm-2">
                          <img src="/assets/img/avatar/01.jpg" width="48" className="rounded-circle" alt="Ralph Edwards" />
                          <div className="ps-3">
                            <h5 className="fw-semibold lh-base mb-0">Ralph Edwards</h5>
                            <span className="fs-sm text-muted">Head of Marketing</span>
                          </div>
                        </div>
                        <img src="/assets/img/brands/01.svg" width="160" className="d-block mt-2 ms-5 mt-sm-0 ms-sm-0" alt="Company logo" />
                      </figcaption>
                    </figure>
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="swiper-slide h-auto">
                    <figure className="card h-100 position-relative border-0 bg-transparent">
                      <blockquote className="card-body p-0 mb-0">
                        <p className="fs-lg mb-0">Mi semper risus ultricies orci pulvinar in at enim orci. Quis facilisis nunc pellentesque in ullamcorper sit. Lorem blandit arcu sapien, senectus libero, amet dapibus cursus quam. Eget pellentesque eu purus volutpat adipiscing malesuada. Purus nisi, tortor vel lacus. Donec diam molestie ultrices vitae eget pulvinar fames. Velit lacus mi purus velit justo, amet. Nascetur lobortis diam, duis orci.</p>
                      </blockquote>
                      <figcaption className="card-footer border-0 d-sm-flex d-md-none w-100 pb-2">
                        <div className="d-flex align-items-center border-end-sm pe-sm-4 me-sm-2">
                          <img src="/assets/img/avatar/06.jpg" width="48" className="rounded-circle" alt="Annette Black" />
                          <div className="ps-3">
                            <h5 className="fw-semibold lh-base mb-0">Annette Black</h5>
                            <span className="fs-sm text-muted">Strategic Advisor</span>
                          </div>
                        </div>
                        <img src="/assets/img/brands/02.svg" width="160" className="d-block mt-2 ms-5 mt-sm-0 ms-sm-0" alt="Company logo" />
                      </figcaption>
                    </figure>
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="swiper-slide h-auto">
                    <figure className="card h-100 position-relative border-0 bg-transparent">
                      <blockquote className="card-body p-0 mb-0">
                        <p className="fs-lg mb-0">Ac at sed sit senectus massa. Massa ante amet ultrices magna porta tempor. Aliquet diam in et magna ultricies mi at. Lectus enim, vel enim egestas nam pellentesque et leo. Elit mi faucibus laoreet aliquam pellentesque sed aliquet integer massa. Orci leo tortor ornare id mattis auctor aliquam volutpat aliquet. Odio lectus viverra eu blandit nunc malesuada vitae eleifend pulvinar. In ac fermentum sit in orci.</p>
                      </blockquote>
                      <figcaption className="card-footer border-0 d-sm-flex d-md-none w-100 pb-2">
                        <div className="d-flex align-items-center border-end-sm pe-sm-4 me-sm-2">
                          <img src="/assets/img/avatar/05.jpg" width="48" className="rounded-circle" alt="Darrell Steward" />
                          <div className="ps-3">
                            <h5 className="fw-semibold lh-base mb-0">Darrell Steward</h5>
                            <span className="fs-sm text-muted">Project Manager</span>
                          </div>
                        </div>
                        <img src="/assets/img/brands/04.svg" width="160" className="d-block mt-2 ms-5 mt-sm-0 ms-sm-0" alt="Company logo" />
                      </figcaption>
                    </figure>
                  </div>
                </SwiperSlide>
              </Swiper>
            </div>
          </div>

          <nav className="pagination d-flex justify-content-center justify-content-md-start">
            <div className="page-item pointer me-2" onClick={handlePrev}>
              <a className="page-link page-prev btn-icon btn-sm">
                <i className="bx bx-chevron-left"></i>
              </a>
            </div>
            <ul className="list-unstyled paginate d-flex justify-content-center w-auto mb-0"></ul>
            <div className="page-item pointer ms-2" onClick={handleNext}>
              <a className="page-link page-next btn-icon btn-sm">
                <i className="bx bx-chevron-right"></i>
              </a>
            </div>
          </nav>
        </div>

        <div className="col-md-4 d-none d-md-block">
          <div className="swiper-tabs">
            <div id="author-1" className={`greyscale card bg-transparent border-0 swiper-tab ${isActiveTab == 0 ? "active" : ""}`}>
              <div className="card-body p-0 rounded-3 bg-size-cover bg-repeat-0 bg-position-top-center" style={{ backgroundImage: "url(assets/img/testimonials/01.jpg)" }}></div>
              <div className="card-footer d-flex w-100 border-0 pb-0">
                <img src="/assets/img/brands/01.svg" width="160" className="d-none d-xl-block" alt="Company logo" />
                <div className="border-start-xl ps-xl-4 ms-xl-2">
                  <h5 className="fw-semibold lh-base mb-0">Ralph Edwards</h5>
                  <span className="fs-sm text-muted">
                    Head of Marketing <span className="d-xl-none d-inline">at Lorem Ltd.</span>
                  </span>
                </div>
              </div>
            </div>

            <div id="author-2" className={`greyscale card bg-transparent border-0 swiper-tab ${isActiveTab == 1 ? "active" : ""}`}>
              <div className="card-body p-0 rounded-3 bg-size-cover bg-repeat-0 bg-position-top-center" style={{ backgroundImage: "url(assets/img/testimonials/02.jpg)" }}></div>
              <div className="card-footer d-flex w-100 border-0 pb-0">
                <img src="/assets/img/brands/02.svg" width="160" className="d-none d-xl-block" alt="Company logo" />
                <div className="border-start-xl ps-xl-4 ms-xl-2">
                  <h5 className="fw-semibold lh-base mb-0">Annette Black</h5>
                  <span className="fs-sm text-muted">
                    Strategic Advisor <span className="d-xl-none d-inline">at Company LLC</span>
                  </span>
                </div>
              </div>
            </div>

            <div id="author-3" className={`greyscale card bg-transparent border-0 swiper-tab ${isActiveTab == 2 ? "active" : ""}`}>
              <div className=" card-body p-0 rounded-3 bg-size-cover bg-repeat-0 bg-position-top-center" style={{ backgroundImage: "url(assets/img/testimonials/03.jpg)" }}></div>
              <div className="card-footer d-flex w-100 border-0 pb-0">
                <img src="/assets/img/brands/04.svg" width="160" className="d-none d-xl-block" alt="Company logo" />
                <div className="border-start-xl ps-xl-4 ms-xl-2">
                  <h5 className="fw-semibold lh-base mb-0">Darrell Steward</h5>
                  <span className="fs-sm text-muted">
                    Project Manager <span className="d-xl-none d-inline">at Ipsum Ltd.</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

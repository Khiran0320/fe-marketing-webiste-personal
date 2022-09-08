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
      <h2 className="h1 pb-2 pb-lg-0 mb-4 mb-lg-5 text-center">Services</h2>
      <div className="row">
        <div className="col-md-8">
          <div className="card border-0 shadow-sm p-4 p-xxl-5 mb-4 me-xxl-4">
            <div className="pb-4 mb-2">
              {/* <span className="btn btn-icon btn-primary btn-lg shadow-primary pe-none">
                <i className="bx bxs-quote-left"></i>
              </span> */}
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
                {/* <SwiperSlide>
                  <div className="swiper-slide h-auto">
                    <figure className="card h-100 position-relative border-0 bg-transparent">
                      <blockquote className="card-body p-0 mb-0">
                        <div className="fs-lg mb-0">
                          <h3>Asset management </h3>
                          <p>Fineqia learns from the success and shortcomings of early entrants in digital asset management and understands the window that exists before the foray of large financial institutions.</p>
                        </div>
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
                </SwiperSlide> */}

                <SwiperSlide>
                  <div className="swiper-slide h-auto">
                    <figure className="card h-100 position-relative border-0 bg-transparent">
                      <blockquote className="card-body p-0 mb-0">
                        <div className="fs-lg mb-0">
                          <h3>Primary Investments</h3>
                          <p>We make investments in early and growth stage blockchain and crypto companies that will be part of the next generation of the Internet (Web 3.0).</p>
                        </div>
                      </blockquote>
                      <figcaption className="card-footer border-0 d-sm-flex d-md-none w-100 pb-2">
                        <div className="d-flex align-items-center border-end-sm pe-sm-4 me-sm-2">
                          {/* <img src="/assets/img/avatar/06.jpg" width="48" className="rounded-circle" alt="Annette Black" />
                          <div className="ps-3">
                            <h5 className="fw-semibold lh-base mb-0">Annette Black</h5>
                            <span className="fs-sm text-muted">Strategic Advisor</span>
                          </div> */}
                        </div>
                        {/* <img src="/assets/img/brands/02.svg" width="160" className="d-block mt-2 ms-5 mt-sm-0 ms-sm-0" alt="Company logo" /> */}
                      </figcaption>
                    </figure>
                  </div>
                </SwiperSlide>
              </Swiper>
            </div>
          </div>
          {/* 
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
          </nav> */}
        </div>

        <div className="col-md-4 d-none d-md-block">
          <div className="swiper-tabs">
            <div id="author-1" className={`greyscale card bg-transparent border-0 swiper-tab ${isActiveTab == 0 ? "active" : ""}`}>
              <div className="card-body p-0 rounded-3 bg-size-cover bg-repeat-0 bg-position-top-center" style={{ filter: "brightness(0.9)", backgroundImage: "url(assets/team/group/_DSC0908.jpg)" }}></div>
              <div className="card-footer d-flex w-100 border-0 pb-0">
                {/* <img src="/assets/img/brands/01.svg" width="160" className="d-none d-xl-block" alt="Company logo" /> */}
                {/* <div className="border-start-xl ps-xl-4 ms-xl-2">
                  <h5 className="fw-semibold lh-base mb-0">Ralph Edwards</h5>
                  <span className="fs-sm text-muted">
                    Head of Marketing <span className="d-xl-none d-inline">at Lorem Ltd.</span>
                  </span>
                </div> */}
              </div>
            </div>

            <div id="author-2" className={`greyscale card bg-transparent border-0 swiper-tab ${isActiveTab == 1 ? "active" : ""}`}>
              <div className="card-body p-0 rounded-3 bg-size-cover bg-repeat-0 bg-position-top-center" style={{ filter: "brightness(0.9)", backgroundImage: "url(assets/team/group/_DSC1038.png)" }}></div>
              <div className="card-footer d-flex w-100 border-0 pb-0">
                {/* <img src="/assets/img/brands/02.svg" width="160" className="d-none d-xl-block" alt="Company logo" />
                <div className="border-start-xl ps-xl-4 ms-xl-2">
                  <h5 className="fw-semibold lh-base mb-0">Annette Black</h5>
                  <span className="fs-sm text-muted">
                    Strategic Advisor <span className="d-xl-none d-inline">at Company LLC</span>
                  </span>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

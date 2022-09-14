/* eslint-disable @next/next/no-img-element */

import { useCallback, useRef, useState } from "react";
// Import Swiper
import { Pagination } from "swiper";
import "swiper/css";
import "swiper/css/pagination";
import { Swiper, SwiperSlide } from "swiper/react";

export default function Testimonials({ content }) {
  let items = content ? content.data.items : [];
  items = items.sort((a, b) => a.fields.sortOrder - b.fields.sortOrder).map((item) => item.fields);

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
            <div className="pb-4 mb-2"></div>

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
                {items &&
                  items.map((item, index) => {
                    return (
                      <SwiperSlide key={index}>
                        <div className="swiper-slide h-auto">
                          <figure className="card h-100 position-relative border-0 bg-transparent">
                            <blockquote className="card-body p-0 mb-0">
                              <div className="fs-lg mb-0">
                                <h3>{item.heading} </h3>
                                <p>{item.servicesDescription.content[0].content[0].value}</p>
                              </div>
                            </blockquote>
                          </figure>
                        </div>
                      </SwiperSlide>
                    );
                  })}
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
              <div className="card-body p-0 rounded-3 bg-size-cover bg-repeat-0 bg-position-top-center" style={{ filter: "brightness(0.9)", backgroundImage: "url(assets/team/group/_DSC0908.jpg)" }}></div>
              <div className="card-footer d-flex w-100 border-0 pb-0"></div>
            </div>

            <div id="author-2" className={`greyscale card bg-transparent border-0 swiper-tab ${isActiveTab == 1 ? "active" : ""}`}>
              <div className="card-body p-0 rounded-3 bg-size-cover bg-repeat-0 bg-position-top-center" style={{ filter: "brightness(0.9)", backgroundImage: "url(assets/team/group/_DSC1038.png)" }}></div>
              <div className="card-footer d-flex w-100 border-0 pb-0"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

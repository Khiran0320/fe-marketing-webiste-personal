import Image from "next/image";
import { Pagination } from "swiper";
import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import styles from "../styles/Benefits.module.css";

export default function Benefits() {
  return (
    <section className="container mb-5 mt-5 pt-lg-5" id="benefits" style={{ filter: "grayscale(1)" }}>
      <Swiper
        modules={[Pagination]}
        slidesPerView={3}
        breakpoints={{
          0: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          960: { slidesPerView: 3 },
        }}
        pagination={{
          el: ".swiper-pagination",
          type: "bullets",
          bulletElement: "span",
          clickable: true,
          bulletClass: "swiper-pagination-bullet",
          bulletActiveClass: "swiper-pagination-bullet-active",
          renderBullet: function (index, className) {
            return `<span class="${className}"></span>`;
          },
        }}
      >
        <SwiperSlide>
          <div className="swiper-slide border-end-lg px-2">
            <div className="text-center">
              <Image src="/assets/img/landing/digital-agency/icons/idea.svg" width="48" height="48" alt="Bulb icon" className={("d-block mb-4 mx-auto", styles.margin_top_zeo)} />
              <h4 className="mb-2 pb-1">Creative Solutions</h4>
              <p className="mx-auto" style={{ maxWidth: "336px" }}>
                Sed morbi nulla pulvinar lectus tempor vel euismod accumsan.
              </p>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="swiper-slide border-end-lg px-2">
            <div className="text-center">
              <Image src="/assets/img/landing/digital-agency/icons/award.svg" width="48" height="48" alt="Award icon" className={("d-block mb-4 mx-auto", styles.margin_top_zeo)} />
              <h4 className="mb-2 pb-1">Award Winning</h4>
              <p className="mx-auto" style={{ maxWidth: "336px" }}>
                Sit facilisis dolor arcu, fermentum vestibulum arcu elementum imperdiet.
              </p>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="swiper-slide px-2">
            <div className="text-center">
              <Image src="/assets/img/landing/digital-agency/icons/team.svg" width="48" height="48" alt="Team icon" className={("d-block mb-4 mx-auto", styles.margin_top_zeo)} />
              <h4 className="mb-2 pb-1">Team of Professionals</h4>
              <p className="mx-auto" style={{ maxWidth: "336px" }}>
                Nam venenatis urna aenean quis feugiat et senectus turpis.
              </p>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
      <div className="swiper-pagination position-relative bottom-0 pt-3 mt-4"></div>
    </section>
  );
}

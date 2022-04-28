import Image from "next/image";
import "swiper/css";
// Import Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import styles from "../styles/Benefits.module.css";

export default function Benefits() {
  return (
    <section className="container mb-5 pt-lg-5" id="benefits">
      <Swiper slidesPerView={3}>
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
    </section>
  );
}

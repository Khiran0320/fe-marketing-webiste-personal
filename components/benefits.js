/* eslint-disable react/jsx-key */
import Image from "next/image";
import { Pagination } from "swiper";
import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import styles from "../styles/Benefits.module.css";

export default function Benefits({ content }) {
  const content_items = content ? content.data.items : [];
  return (
    <section className="container mb-5 mt-5 pt-lg-5" id="benefits" style={{ filter: "grayscale(1)" }}>
      {content_items ? (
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
              return `<span key="${index}" class="${className}"></span>`;
            },
          }}
        >
          {content_items.map((item, index) => {
            return (
              <SwiperSlide key={index.toString()}>
                <div className={`swiper-slide px-2 ${index !== content_items.length - 1 ? "border-end-lg" : ""}`}>
                  <div className="text-center">
                    <Image src={"https://" + item.fields.icon.fields.file.url} width="48" height="48" alt="Bulb icon" className={("d-block mb-4 mx-auto", styles.margin_top_zeo)} />
                    <h4 className="mb-2 pb-1">{item.fields.title}</h4>
                    <p className="mx-auto" style={{ maxWidth: "336px" }}>
                      {item.fields.text}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      ) : (
        <p className="text-md-center">missing content</p>
      )}

      <div className="swiper-pagination position-relative bottom-0 pt-3 mt-4"></div>
    </section>
  );
}

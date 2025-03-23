import { useEffect, useState } from "react";
import { Pagination } from "swiper";
import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";

export default function SocialMedia({ content }) {
  const [media, setMedia] = useState(null);
  useEffect(() => {
    let content_items = content ? content.data.items : [];
    content_items = content_items.map((item) => {
      return item.fields;
    });
    setMedia(content_items);
  }, [content]);

  return (
    <section className="container text-center py-5 my-2 my-md-4 my-lg-5">
      <h2 className="h1 mb-4"> Social Networks</h2>
      <p className="fs-lg text-muted pb-2 mb-5">Follow us and keep up to date with the freshest news!</p>
      <Swiper
        modules={[Pagination]}
        breakpoints={{
          0: { slidesPerView: 2 },
          500: { slidesPerView: 3 },
          650: { slidesPerView: 4 },
          900: { slidesPerView: 4 },
          1100: { slidesPerView: 4 },
        }}
        pagination={{
          el: ".swiper-pagination-social",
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
        {media &&
          media
            .sort((a, b) => a.sortOrder - b.sortOrder)
            .map((media) => {
              return (
                <SwiperSlide key={media.sortOrder}>
                  <div className="position-relative  text-center border-end mx-n1">
                    <a  href={media?.mediaUrl} target="_blank" className="btn socialborder btn-icon btn-secondary btn-facebook btn-lg stretched-link" rel="noreferrer">
                      <i className={`p  bx bxl-${media?.media.toLowerCase()}`}></i>
                    </a>
                    <div className="pt-4">
                      <h6 className="mb-1">{media?.media}</h6>
                      <p className="fs-sm text-muted mb-0">{media?.mediaTag}</p>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
        {/* <SwiperSlide>
          <div className="position-relative text-center border-end mx-n1">
            <a href="https://www.facebook.com/Fineqia/" target="_blank" className="btn btn-icon btn-secondary btn-facebook btn-lg stretched-link" rel="noreferrer">
              <i className="bx bxl-facebook"></i>
            </a>
            <div className="pt-4">
              <h6 className="mb-1">Facebook</h6>
              <p className="fs-sm text-muted mb-0">fineqia</p>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="position-relative text-center border-end mx-n1">
            <a href="https://www.instagram.com/fineqia.international/" target="_blank" className="btn btn-icon btn-secondary btn-instagram btn-lg stretched-link" rel="noreferrer">
              <i className="bx bxl-instagram"></i>
            </a>
            <div className="pt-4">
              <h6 className="mb-1">Instagram</h6>
              <p className="fs-sm text-muted mb-0">@fineqia</p>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="position-relative text-center border-end mx-n1">
            <a href="https://twitter.com/fineqiaplatform?lang=en" target="_blank" className="btn btn-icon btn-secondary btn-twitter btn-lg stretched-link" rel="noreferrer">
              <i className="bx bxl-twitter"></i>
            </a>
            <div className="pt-4">
              <h6 className="mb-1">Twitter</h6>
              <p className="fs-sm text-muted mb-0">@fineqia</p>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="position-relative text-center border-end mx-n1">
            <a href="https://www.linkedin.com/company/fineqia/" target="_blank" className="btn btn-icon btn-secondary btn-linkedin btn-lg stretched-link" rel="noreferrer">
              <i className="bx bxl-linkedin"></i>
            </a>
            <div className="pt-4">
              <h6 className="mb-1">LinkedIn</h6>
              <p className="fs-sm text-muted mb-0">fineqia Inc.</p>
            </div>
          </div>
        </SwiperSlide> */}
      </Swiper>
      <div className="swiper-pagination-social position-relative bottom-0 pt-3 mt-4"></div>
    </section>
  );
}

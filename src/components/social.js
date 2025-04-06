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
      <h2 className="h1 mb-4">We Have Social Networks</h2>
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
                  <div className="position-relative text-center border-end mx-n1">
                    <a
                      href={media?.mediaUrl}
                      target="_blank"
                      className="btn btn-icon btn-BG btn-facebook btn-lg stretched-link"
                      rel="noreferrer"
                    >
                      {media?.media.toLowerCase() === 'twitter' ? (
                        <svg
                          className="twitter-icon"
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 30 30"
                          width="25px"
                          height="25px"
                        >
                          <path d="M26.37,26l-8.795-12.822l0.015,0.012L25.52,4h-2.65l-6.46,7.48L11.28,4H4.33l8.211,11.971L12.54,15.97L3.88,26h2.65 l7.182-8.322L19.42,26H26.37z M10.23,6l12.34,18h-2.1L8.12,6H10.23z" />
                        </svg>
                      ) : (
                        <i className={`bx bxl-${media?.media.toLowerCase()}`}></i>
                      )}
                    </a>
                    <div className="pt-4">
                      <h6 className="mb-1">{media?.media}</h6>
                      <p className="fs-sm text-muted mb-0">{media?.mediaTag}</p>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
      </Swiper>
      <div className="swiper-pagination-social position-relative bottom-0 pt-3 mt-4"></div>
    </section>
  );
}

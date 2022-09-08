/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import Link from "next/link";

// cision news
import { fetchNews } from "@lib/cision";
// contentful
import { fetchContent } from "@lib/contenful";

export default function Press({ news, stockUrl, newsAlertUrl }) {
  return (
    <Layout darkModeFooter={true}>
      <div className="position-relative pt-5">
        <div className="container position-relative zindex-5 pt-5 px-3">
          <Breadcrumb />

          <div className="row align-items-end gy-3 mb-4 pb-lg-3 pb-1">
            <div className="col-lg-4 col-md-4">
              <h1 className="mb-2 mb-md-0">News</h1>
            </div>
          </div>

          <section className="mb-lg-5 news-cards">
            <div className="news-wrapper">
              <div className="myIframe">
                <iframe src={stockUrl} />
              </div>

              <div>
                {" "}
                {news?.length > 0
                  ? news.map((item, index) => {
                      return (
                        <article className="card border-0 shadow-sm overflow-hidden mb-4" key={item.release.id[0]}>
                          <div className="row g-0">
                            <div className="col-sm-12">
                              <div className="card-body news">
                                {item.images && item.images.length > 0 ? (
                                  <div className="card-image">
                                    <img style={{ maxWidth: "80%" }} src={item.images[0].image} />
                                  </div>
                                ) : (
                                  <div className="card-image-blank"></div>
                                )}
                                <div className="card-body-content">
                                  <div className="d-flex align-items-center mb-3">
                                    <a href="#" className="badge fs-sm text-nav bg-secondary text-decoration-none">
                                      {item.release.origin[0].toUpperCase()}
                                    </a>
                                    <span className="fs-sm text-muted border-start ps-3 ms-3">{new Date(item.release.releaseDate[0]).toLocaleDateString("en-GB")}</span>
                                  </div>
                                  <h3 className="h4">{item.release.headline[0]}</h3>
                                  <div dangerouslySetInnerHTML={{ __html: item?.release.summary[0] }}></div>
                                  <hr className="my-4"></hr>
                                  <div className="d-flex justify-content-end">
                                    <Link
                                      href={{
                                        pathname: "/article",
                                        query: `id=${item.release.id[0]}`,
                                      }}
                                      passHref
                                    >
                                      <a className="d-flex justify-content-end fw-bold text-dark text-decoration-none me-3">Read More</a>
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </article>
                      );
                    })
                  : "no news data found"}
              </div>
            </div>
            <div className="myIframe">
              <iframe src={newsAlertUrl} />
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}

export const getStaticProps = async () => {
  const content = await fetchContent({
    components: ["urls"],
  });

  const getContent = (type) => content.find((item) => item.type === type);
  const urls = getContent("urls");
  const newsUrls = urls.data.items[0].fields.news;
  const stockUrl = urls.data.items[0].fields.stockChart;
  const newsAlertUrl = urls.data.items[0].fields.newsAlerts;

  let news = await fetchNews(newsUrls);
  // map news items so we pull correct image assets as well
  news = news
    .map((item) => {
      return {
        ...item,
        images: item.release.assets ? item.release.assets[0].asset.filter((a) => a.$.type === "gallery") : null,
      };
    })
    .filter(Boolean);

  return {
    props: { news, stockUrl, newsAlertUrl },
  };
};

/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { regionAtom } from "@utils/atom";
import { getRegions } from "@utils/regions";
import { useAtom } from "jotai";
import Link from "next/link";
// device detect
import { BrowserView, MobileView } from "react-device-detect";

// cision news
import { fetchNews } from "@lib/cision";
// contentful
import { fetchContent } from "@lib/contenful";
import { useEffect, useState } from "react";

export default function Press({ newsItems, newsUrls, stockUrl, newsAlertUrl }) {
  const [news, setNews] = useState(null);
  const [loader, setLoader] = useState(false);
  const [pages, setPages] = useState(null);
  const [region, setRegion] = useAtom(regionAtom);
  const [currentPage, setCurrentPage] = useState(1);

  async function loadMore(index) {
    setLoader(true);
    setCurrentPage(index);
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}news?page=${index - 1}`);
    const data = await response.json();
    setPages(Array.from({ length: data.news.chunks }, (_, i) => i + 1));
    setNews(data.news.items);
    const section = document.querySelector("#page-title");
    section.scrollIntoView({ behavior: "smooth", block: "start" });
    setLoader(false);
  }

  useEffect(() => {
    setPages(Array.from({ length: newsItems?.chunks }, (_, i) => i + 1));
    setNews(newsItems?.items);
  }, [newsItems]);

  return (
    <Layout darkModeFooter={true}>
      <div className="position-relative pt-5  ">
        <div className="position-absolute top-0 bottom-0 start-0 w-100 bg-position-bottom-center bg-size-cover bg-repeat-0" style={{ opacity: "0.2", filter: "grayscale(1)", backgroundImage: "url(/assets/img/Fineqia_Abstract_Widescreen_33.png)" }}>
          <div className="d-lg-none" style={{ height: "960px" }}></div>
          <div className="d-none d-lg-block" style={{ height: "768px" }}></div>
        </div>
        <div className="container position-relative  pt-5 px-3">
          <Breadcrumb />

          <div className="row align-items-end gy-3 mb-4 pb-lg-3 pb-1">
            <div className="col-lg-4 col-md-4">
              <h1 id="page-title" className="mb-2 mb-md-0">
                News
              </h1>
            </div>
          </div>

          <div className="offcanvas offcanvas-end" id="offcanvasRight" tabIndex="-1">
            <div className="offcanvas-header border-bottom">
              <h5 className="offcanvas-title">News Alerts</h5>
            </div>
            <div className="offcanvas-body">
              <button className="btn offcanvas-btn" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight">
                Sign up for News Alerts
              </button>
              <div className="myIframe" style={{ minHeight: "100%" }}>
                <iframe loading="eager" src={newsAlertUrl} />
              </div>
            </div>
          </div>

          <section className="mb-lg-5 news-cards">
            <div className="news-wrapper">
              <BrowserView>
                <div className="myIframe stocks" style={{ minHeight: "700px", background: "white", borderRadius: "4px" }}>
                  <iframe loading="eager" src={stockUrl} />
                </div>
              </BrowserView>
              <MobileView>
                <div className="myIframe stocks mobile">
                  <iframe loading="eager" src={stockUrl} />
                </div>
              </MobileView>

              <div>
                {news?.length > 0
                  ? news.map((item, index) => {
                      return (
                        <article className="card border-0 shadow-sm overflow-hidden mb-4" key={item.release.id[0]}>
                          <div className="row g-0">
                            <div className="col-sm-12">
                              <div className="card-header">
                                <span className="fs-sm text-muted">{new Date(item.release.releaseDate[0]).toDateString()}</span>
                              </div>
                              <div className={`card-body news ${item.images && item.images.length > 0 ? "has-image" : null}`}>
                                {item.images && item.images.length > 0 ? (
                                  <div className="card-image">
                                    <img style={{ maxWidth: "80%" }} src={item.images[0].image} />
                                  </div>
                                ) : null}
                                <div className="card-body-content">
                                  <h3 className="h4">{item.release.headline[0]}</h3>
                                  <div dangerouslySetInnerHTML={{ __html: item?.release.summary[0] }}></div>
                                  <hr className="my-4"></hr>
                                  <div className="d-flex justify-content-end">
                                    <Link
                                      href={{
                                        pathname: `/article`,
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
                  : "Sorry, there was an error loading the news. Please try again later."}
              </div>
            </div>
            {loader ? (
              <div className="news-pagination">
                <p className="spinner-grow spinner-grow-sm"></p>
              </div>
            ) : (
              <div className="news-pagination">
                {pages &&
                  pages.map((page) => {
                    return (
                      <button key={page} onClick={() => loadMore(page)} className={`${page === currentPage ? "is-active" : null}  btn btn-outline-secondary btn-icon rounded-circle`} type="button">
                        {page}
                      </button>
                    );
                  })}
              </div>
            )}
          </section>
        </div>
      </div>
    </Layout>
  );
}

export const getStaticProps = async () => {
  try {
    const content = await fetchContent({
      components: ["urls"],
    });

    const getContent = (type) => content.find((item) => item.type === type);
    const urls = getContent("urls");
    const newsUrls = urls.data.items[0].fields.news;
    const stockUrl = urls.data.items[0].fields.stockChart;
    const newsAlertUrl = urls.data.items[0].fields.newsAlerts;

    const response = await fetchNews(newsUrls, 0);
    // map news items so we pull correct image assets as well
    const filteredNews = response.data.filter((item) => Object.keys(item).length !== 0);
    const newsItems = {
      items: filteredNews
        .map((item) => {
          return {
            ...item,
            images: item.release.assets ? item.release.assets[0].asset.filter((a) => a.$.type === "gallery") : null,
          };
        })
        .filter(Boolean),
      chunks: response.chunks,
    };

    return {
      props: { newsItems, newsUrls, stockUrl, newsAlertUrl },
      revalidate: 300,
    };
  } catch (error) {
    return { props: {} };
  }
};

export async function getStaticPaths() {
  const regions = getRegions();

  let pathsWithRegions = regions.map((region) => ({ params: { region: region } })).flat();
  const paths = pathsWithRegions;
  return {
    paths,
    fallback: false,
  };
}

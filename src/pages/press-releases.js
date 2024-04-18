/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
// device detect
import Link from "next/link";
import { BrowserView, MobileView } from "react-device-detect";

// cision news
// contentful
import { documentToHtmlString } from "@contentful/rich-text-html-renderer";
import { fetchContent } from "@lib/contenful";
import { useEffect, useState } from "react";

import TradingViewWidget from "../fragments/ticker";

const createSummary = (str, n) => {
  return (
    str
      .replace(/\s+/g, " ")
      .split(/(?=\s)/gi)
      .slice(0, n)
      .join("") + "..."
  );
};

export default function Press({ newsAlertUrl, content, pressReleases }) {
  const [socials, setSocials] = useState(null);
  const [news, setNews] = useState([]);

  useEffect(() => {
    if (content) {
      const getContent = (type) => [content].find((item) => item.type === type);
      const items = pressReleases.data.items
        .map((item) => {
          return {
            title: item.fields.committeeType,
            date: item.fields.date,
            slug: item.fields.slug,
            content: documentToHtmlString(item.fields.content, {
              renderNode: {
                "embedded-asset-block": (node) => `<img class="img-fluid" src="${node.data.target.fields.file.url}"/>`,
              },
            }),
          };
        })
        .sort((a, b) => new Date(b.date) - new Date(a.date));
      setSocials(getContent("socialMedia"));
      setNews(items);
    }
  }, []);

  return (
    <Layout darkModeFooter={true} socials={socials}>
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
                Press Releases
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
                <div className="myIframe stocks" style={{ height: "600px", width: "500px", background: "white", borderRadius: "4px", overflow: "hidden" }}>
                  {/* <iframe loading="eager" src={stockUrl} /> */}
                  <TradingViewWidget height={"550px"} />
                </div>
              </BrowserView>
              <MobileView>
                <div className="myIframe stocks mobile" style={{ borderRadius: "4px", overflow: "hidden", marginTop: "-10em" }}>
                  <TradingViewWidget height={"200px"} />
                </div>
              </MobileView>

              <div>
                {news?.length > 0
                  ? news.map((item) => {
                      return (
                        <article className="card border-0 shadow-sm overflow-hidden mb-4" key={item.slug}>
                          <div className="row g-0">
                            <div className="col-sm-12">
                              <div className="card-header">
                                <span className="fs-sm text-muted">{new Date(item.date).toDateString()}</span>
                              </div>
                              <div className={`card-body news`}>
                                <div className="card-body-content">
                                  <h3 className="h4">{item.title}</h3>
                                  <div dangerouslySetInnerHTML={{ __html: createSummary(item.content, 40) }}></div>
                                  <hr className="my-4"></hr>
                                  <div className="d-flex justify-content-end">
                                    <Link
                                      href={{
                                        pathname: `/article`,
                                        query: `id=${item.slug}`,
                                      }}
                                      passHref
                                      legacyBehavior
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
                  : null}
              </div>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}

export const getServerSideProps = async () => {
  const content = await fetchContent({
    components: ["urls", "socialMedia", "committees"],
  });

  const getContent = (type) => content.find((item) => item.type === type);
  const urls = getContent("urls");
  const socialContent = getContent("socialMedia");
  const pressReleases = getContent("committees");
  const newsAlertUrl = urls.data.items[0].fields.newsAlerts;

  return {
    props: { newsAlertUrl, content: socialContent, pressReleases },
  };
};

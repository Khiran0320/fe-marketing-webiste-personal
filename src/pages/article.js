import Layout from "@components/layout";
import Link from "next/link";
import { useRouter } from "next/router";
// cision news
import { fetchNews } from "@lib/cision";

export default function Article({ news }) {
  const router = useRouter();
  const article = news.filter((item) => item.release.id[0] === router.query.id)[0];
  console.log(article);

  return (
    <Layout darkModeFooter={true}>
      <div className="position-relative pt-5">
        <div className="container position-relative zindex-5 pt-5 px-3">
          <nav className="pt-md-2 pt-lg-3 pb-4 pb-md-5 mb-xl-4" aria-label="breadcrumb">
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item">
                <Link href="/" passHref>
                  <a>
                    <i className="bx bx-home-alt fs-lg me-1"></i>Home
                  </a>
                </Link>
              </li>
              <li className="breadcrumb-item active capitalize" aria-current="page">
                <Link href="/news" passHref>
                  <a>News</a>
                </Link>
              </li>
              <li className="breadcrumb-item active capitalize" aria-current="page">
                Article
              </li>
            </ol>
          </nav>
          {article && article.release ? (
            <>
              <section className="container mt-4 pt-lg-2 pb-3">
                <h1 className="pb-3" style={{ maxWidth: "970px" }}>
                  {article.release.headline[0]}
                </h1>
                <div className="d-flex flex-md-row flex-column align-items-md-center justify-content-md-between mb-3">
                  <div className="d-flex align-items-center flex-wrap text-muted mb-md-0 mb-4">
                    <div className="fs-xs border-end pe-3 me-3 mb-2">
                      <span className="badge bg-faded-primary text-primary fs-base">{article.release.origin[0].toUpperCase()}</span>
                    </div>
                    <div className="fs-sm pe-3 me-3 mb-2">{new Date(article.release.releaseDate[0]).toLocaleDateString("en-GB")}</div>
                  </div>
                </div>
              </section>
              {article.images ? (
                <div className="jarallax mb-lg-5 mb-4" data-jarallax data-speed="0.4" style={{ height: "36.45vw", minHeight: "300px" }}>
                  <div className="jarallax-img" style={{ backgroundImage: `url(${article.images[0].image})` }}></div>
                </div>
              ) : null}
              <section className="container mb-5 pt-4 pb-2 py-mg-4">
                <div className="row gy-4">
                  <div className="col-lg-9">
                    <div dangerouslySetInnerHTML={{ __html: article.release.body }}></div>
                  </div>
                </div>
              </section>
            </>
          ) : (
            <p>Loading article...</p>
          )}
        </div>
      </div>
    </Layout>
  );
}

export const getStaticProps = async () => {
  let news = await fetchNews();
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
    props: { news },
  };
};

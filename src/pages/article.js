import Layout from "@components/layout";
import { fetchAllNews } from "@lib/cision";
import { regionAtom } from "@utils/atom";
import { regionToURI } from "@utils/regionToURI";
import { useAtom } from "jotai";
import Link from "next/link";
import { useRouter } from "next/router";

// social media
import { SiFacebook, SiLinkedin, SiTwitter, SiWhatsapp } from "react-icons/si";
import { FacebookShareButton, LinkedinShareButton, TwitterShareButton, WhatsappShareButton } from "react-share";

export default function Article({ article, host }) {
  const router = useRouter();
  const [region, setRegion] = useAtom(regionAtom);

  const loc = `${host}${router.asPath}`;

  return (
    <Layout darkModeFooter={true}>
      <div className="position-relative pt-5  ">
        <div className="container position-relative  pt-5 px-3">
          <nav className="pt-md-2 pt-lg-3 pb-4 pb-md-5 mb-xl-4" aria-label="breadcrumb">
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item">
                <Link href={`/${regionToURI(region)}`} passHref>
                  <a>
                    <i className="bx bx-home-alt fs-lg me-1"></i>Home
                  </a>
                </Link>
              </li>
              <li className="breadcrumb-item active capitalize" aria-current="page">
                <Link href={`/${regionToURI(region)}/news`} passHref>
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
              <section className=" mt-4 pt-lg-2">
                <h1 className="pb-3" style={{ maxWidth: "970px" }}>
                  {article.release.headline[0]}
                </h1>
                <div className="social-media-share mb-3 mt-3 card-header header-article">
                  <div style={{ color: "#f99172" }} className="border-end prs-3">
                    {new Date(article.release.releaseDate[0]).toDateString()}
                  </div>
                  {loc ? (
                    <>
                      <WhatsappShareButton url={loc} title={article.release.headline[0]}>
                        <SiWhatsapp style={{ opacity: "0.5" }} size={18} />
                      </WhatsappShareButton>
                      <FacebookShareButton url={loc} title={article.release.headline[0]}>
                        <SiFacebook style={{ opacity: "0.5" }} size={18} />
                      </FacebookShareButton>
                      <TwitterShareButton url={loc} title={article.release.headline[0]}>
                        <SiTwitter style={{ opacity: "0.5" }} size={18} />
                      </TwitterShareButton>
                      <LinkedinShareButton url={loc} title={article.release.headline[0]}>
                        <SiLinkedin style={{ opacity: "0.5" }} size={18} />
                      </LinkedinShareButton>
                    </>
                  ) : null}
                </div>
              </section>
              <section className=" mb-5 pt-2 pb-2 py-mg-4">
                <div className="row gy-4">
                  <div className="col-lg-9">
                    <div dangerouslySetInnerHTML={{ __html: article.release.body }}></div>
                  </div>
                </div>
              </section>
            </>
          ) : (
            <p className="spinner-grow spinner-grow-sm"></p>
          )}
        </div>
      </div>
    </Layout>
  );
}

export const getServerSideProps = async ({ req, query }) => {
  let news = await fetchAllNews();
  // map news items so we pull correct image assets as well
  news = news.filter((item) => Object.keys(item).length !== 0);
  news = news
    .map((item) => {
      return {
        ...item,
        images: item.release.assets ? item.release.assets[0].asset.filter((a) => a.$.type === "gallery") : null,
      };
    })
    .filter(Boolean);

  const article = news.filter((item) => item.release.id[0] === query.id)[0];
  const host = req.headers.host;

  return {
    props: { article, host },
  };
};

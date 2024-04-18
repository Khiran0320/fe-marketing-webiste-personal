import Layout from "@components/layout";
import { fetchContent } from "@lib/contenful";
import { regionAtom } from "@utils/atom";
import { regionToURI } from "@utils/regionToURI";
import { useAtom } from "jotai";
import Link from "next/link";
import { useRouter } from "next/router";

// social media
import { useEffect, useState } from "react";
import { SiFacebook, SiLinkedin, SiTwitter, SiWhatsapp } from "react-icons/si";
import { FacebookShareButton, LinkedinShareButton, TwitterShareButton, WhatsappShareButton } from "react-share";

import { documentToHtmlString } from "@contentful/rich-text-html-renderer";

export default function Article({ article, content, host }) {
  const router = useRouter();
  const [socials, setSocials] = useState(null);
  const [region, setRegion] = useAtom(regionAtom);

  const loc = `${host}${router.asPath}`;

  useEffect(() => {
    if (content) {
      const getContent = (type) => [content].find((item) => item.type === type);
      setSocials(getContent("socialMedia"));
    }
  }, []);

  return (
    <Layout darkModeFooter={true} socials={socials}>
      <div className="position-relative pt-5  ">
        <div className="container position-relative  pt-5 px-3">
          <nav className="pt-md-2 pt-lg-3 pb-4 pb-md-5 mb-xl-4" aria-label="breadcrumb">
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item">
                <Link href={`/${regionToURI(region)}`} passHref legacyBehavior>
                  <a>
                    <i className="bx bx-home-alt fs-lg me-1"></i>Home
                  </a>
                </Link>
              </li>
              <li className="breadcrumb-item active capitalize" aria-current="page">
                <Link href={`/press-releases`} passHref legacyBehavior>
                  <a>Press Releases</a>
                </Link>
              </li>
              <li className="breadcrumb-item active capitalize" aria-current="page">
                Article
              </li>
            </ol>
          </nav>
          {article && article.fields ? (
            <>
              <section className=" mt-4 pt-lg-2">
                <h1 className="pb-3" style={{ maxWidth: "970px" }}>
                  {article.fields.committeeType}
                </h1>
                <div className="social-media-share mb-3 mt-3 card-header header-article">
                  <div style={{ color: "#f99172" }} className="border-end prs-3">
                    {new Date(article.fields.date).toDateString()}
                  </div>
                  {loc ? (
                    <>
                      <WhatsappShareButton url={loc} title={article.fields.committeeType}>
                        <SiWhatsapp style={{ opacity: "0.5" }} size={18} />
                      </WhatsappShareButton>
                      <FacebookShareButton url={loc} title={article.fields.committeeType}>
                        <SiFacebook style={{ opacity: "0.5" }} size={18} />
                      </FacebookShareButton>
                      <TwitterShareButton url={loc} title={article.fields.committeeType}>
                        <SiTwitter style={{ opacity: "0.5" }} size={18} />
                      </TwitterShareButton>
                      <LinkedinShareButton url={loc} title={article.fields.committeeType}>
                        <SiLinkedin style={{ opacity: "0.5" }} size={18} />
                      </LinkedinShareButton>
                    </>
                  ) : null}
                </div>
              </section>
              <section className=" mb-5 pt-2 pb-2 py-mg-4">
                <div className="row gy-4">
                  <div className="col-lg-9">
                    <div
                      dangerouslySetInnerHTML={{
                        __html: documentToHtmlString(article.fields.content, {
                          renderNode: {
                            "embedded-asset-block": (node) => `<img class="img-fluid" src="${node.data.target.fields.file.url}"/>`,
                          },
                        }),
                      }}
                    ></div>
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
  const host = req.headers.host;

  const content = await fetchContent({
    components: ["socialMedia", "committees"],
  });

  const getContent = (type) => content.find((item) => item.type === type);
  const socialContent = getContent("socialMedia");
  const pressReleases = getContent("committees");
  const slug = query.id;
  const article = pressReleases.data.items.find((item) => item.fields.slug === slug);

  return {
    props: { article, content: socialContent, host },
  };
};

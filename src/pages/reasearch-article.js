
import Layout from "@components/layout";
import { fetchContent } from "@lib/contenful";
import { regionAtom } from "@utils/atom";
import { regionToURI } from "@utils/regionToURI";
import { useAtom } from "jotai";
import Link from "next/link";
import { useRouter } from "next/router";
const md = require("markdown-it")({
    html: true,
});
import { useEffect, useState } from "react";
import { SiFacebook, SiLinkedin, SiTwitter, SiWhatsapp } from "react-icons/si";
import { FacebookShareButton, LinkedinShareButton, TwitterShareButton, WhatsappShareButton } from "react-share";


export default function ReasearchArticle({ article, content, host }) {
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
                                <Link href={`/${regionToURI(region)}`} passHref>
                                    <a>
                                        <i className="bx bx-home-alt fs-lg me-1"></i>Home
                                    </a>
                                </Link>
                            </li>
                            <li className="breadcrumb-item active capitalize" aria-current="page">
                                <Link href={`/research`} passHref>
                                    <a>Research</a>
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
                                    {article.fields.researchName}
                                </h1>
                                <img src={`https:${article.fields.researchImage.fields.file.url}`} alt="Image" className="image-height"/>
                                <div className="social-media-share mb-3 mt-3 card-header header-article">
                                    <div style={{ color: "#f99172" }} className="border-end prs-3">
                                        {new Date(article.fields.reportDate).toDateString()}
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
                                        <div className="mb-4 sizeText" dangerouslySetInnerHTML={{ __html: md.render(`${article.fields.researchDescription} }`) }}></div>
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
        components: ["socialMedia", "research"],
    });

    const getContent = (type) => content.find((item) => item.type === type);
    const socialContent = getContent("socialMedia");
    const pressReleases = getContent("research");
    const slug = query.id;
    const article = pressReleases.data.items.find((item) => item.fields.slug === slug);
   
    return {
        props: { article, content: socialContent, host },
    };
};

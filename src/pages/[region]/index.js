import { regionAtom, uriAction } from "@utils/atom";
import { useAtom } from "jotai";
import { useRouter } from "next/router";
import { useEffect } from "react";

// export default function Region() {
//   const router = useRouter();
//   const [region, setRegion] = useAtom(regionAtom);
//   const query = router.query?.region || null;

//   useEffect(() => {
//     if (query === "ca") setRegion("Canada");
//     if (query === "eu") setRegion("European Union");
//     if (query === "uk") setRegion("United Kingdom");
//     if (query === "li") setRegion("Liechtenstein");
//     router.push("/");
//   }, [query, router, setRegion]);
// }

import Awards from "@components/awards";
import Benefits from "@components/benefits";
import ContactCTA from "@components/contact-cta";
import Hero from "@components/hero";
import Layout from "@components/layout";
import Services from "@components/services";
import Testimonials from "@components/testimonials";
import BlogFragment from "@fragments/blog";
import { fetchContent } from "@lib/contenful";

// cision news
import { fetchNews } from "@lib/cision";

export default function Region({ content, page, news }) {
  const router = useRouter();
  const [region, setRegion] = useAtom(regionAtom);
  const [uri, setUri] = useAtom(uriAction);
  const query = router.query?.region || "no-query";
  useEffect(() => {
    if (query === "ca") setRegion("Canada");
    if (query === "eu") setRegion("European Union");
    if (query === "uk") setRegion("United Kingdom");
    if (query === "us") setRegion("United States");
    if (query === "li") setRegion("Liechtenstein");
    if (query === "un") setRegion("Rest of the World");

    setUri(query);
  }, [query, setRegion, setUri, uri]);

  const getContent = (type) => content.find((item) => item.type === type);
  return (
    <Layout darkModeFooter={true} page={page}>
      <Hero content={getContent("homeHero")} />
      <Benefits content={getContent("homeBenefits")} />
      <Services content={getContent("homePortfolio")} />
      <Testimonials content={getContent("homeServices")} />
      <Awards content={getContent("homePartners")} />
      <div className="bg-secondary mb-5 pt-5">
        <BlogFragment content={getContent("homeBlogType")} images={getContent("homeBlogImages")} news={news} />
        <ContactCTA />
      </div>
    </Layout>
  );
}

export const getServerSideProps = async () => {
  const content = await fetchContent({
    components: ["homeHero", "homeBenefits", "homePartners", "homePortfolio", "homeServices", "homeBlogType", "homeBlogImages", "cookies", "urls"],
  });

  const getContent = (type) => content.find((item) => item.type === type);
  const page = getContent("cookies");

  // load news
  const blogType = getContent("homeBlogType");
  const type = blogType.data.items[0].fields.type;
  let news;

  if (type === "news") {
    const urls = getContent("urls");
    const newsUrls = urls.data.items[0].fields.news;
    const response = await fetchNews(newsUrls, 0);
    // map news items so we pull correct image assets as well
    news = {
      items: response.data
        .map((item) => {
          return {
            ...item,
            images: item.release.assets ? item.release.assets[0].asset.filter((a) => a.$.type === "gallery") : null,
          };
        })
        .filter(Boolean)
        .slice(0, 3),
    };
  }

  return {
    props: { content, page, news },
  };
};

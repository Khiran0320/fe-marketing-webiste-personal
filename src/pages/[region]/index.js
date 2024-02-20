import { regionAtom, uriAction } from "@utils/atom";
import { useAtom } from "jotai";
import { useRouter } from "next/router";
import { useEffect } from "react";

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
    if (query === "xx") setRegion("Other Country");
    if (query === "se") setRegion("Sweden");
    if (query === "es") setRegion("Spain");
    if (query === "sl") setRegion("Slovenia");
    if (query === "sk") setRegion("Slovakia");
    if (query === "pt") setRegion("Portugal");
    if (query === "pl") setRegion("Poland");
    if (query === "no") setRegion("Norway");
    if (query === "nl") setRegion("Netherlands");
    if (query === "mt") setRegion("Malta");
    if (query === "lu") setRegion("Luxembourg");
    if (query === "it") setRegion("Italy");
    if (query === "ir") setRegion("Ireland");
    if (query === "gr") setRegion("Greece");
    if (query === "de") setRegion("Germany");
    if (query === "fr") setRegion("France");
    if (query === "fi") setRegion("Finland");
    if (query === "ee") setRegion("Estland");
    if (query === "dk") setRegion("Denmark");
    if (query === "cy") setRegion("Cyprus");
    if (query === "be") setRegion("Belgium");
    if (query === "at") setRegion("Austria");

    setUri(query);
  }, [query, setRegion, setUri, uri]);

  const getContent = (type) => content.find((item) => item.type === type);

  return (
    <Layout darkModeFooter={true} page={page} socials={getContent("socialMedia")}>
      <Hero content={getContent("homeHero")} />
      <Benefits content={getContent("homeBenefits")} />
      <Services content={getContent("homePortfolio")} />
      <Testimonials content={getContent("homeServices")} />
      <Awards content={getContent("homePartners")} />
      <div className="bg-secondary mb-5 pt-5">
        {news && <BlogFragment content={getContent("homeBlogType")} images={getContent("homeBlogImages")} news={news} />}
        <ContactCTA />
      </div>
    </Layout>
  );
}

export const getServerSideProps = async () => {
  const content = await fetchContent({
    components: ["homeHero", "homeBenefits", "homePartners", "homePortfolio", "homeServices", "homeBlogType", "homeBlogImages", "cookies", "urls", "socialMedia"],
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
    // const filteredNews = response.data.filter((item) => Object.keys(item).length !== 0);
    news = {
      items: response.data
        .map((item) => {
          return {
            ...item,
            images: item?.release?.assets ? item?.release?.assets[0].asset.filter((a) => a.$.type === "gallery") : null,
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

import { useEffect } from "react";
import { useRouter } from "next/router";
import { useAtom } from "jotai";
import { regionAtom, uriAction } from "@utils/atom";
import Layout from "@components/layout";
import Hero from "@components/hero";
import Benefits from "@components/benefits";
import Services from "@components/services";
import Testimonials from "@components/testimonials";
import Awards from "@components/awards";
import BlogFragment from "@fragments/blog";
import ContactCTA from "@components/contact-cta";
import { fetchContent } from "@lib/contenful";
import { fetchNews } from "@lib/cision";

// Region code to name mapping
const regionMap = {
  ca: "Canada",
  eu: "European Union",
  uk: "United Kingdom",
  us: "United States",
  li: "Liechtenstein",
  xx: "Other Country",
  se: "Sweden",
  es: "Spain",
  sl: "Slovenia",
  sk: "Slovakia",
  pt: "Portugal",
  pl: "Poland",
  no: "Norway",
  nl: "Netherlands",
  mt: "Malta",
  lu: "Luxembourg",
  it: "Italy",
  ir: "Ireland",
  gr: "Greece",
  de: "Germany",
  fr: "France",
  fi: "Finland",
  ee: "Estland",
  dk: "Denmark",
  cy: "Cyprus",
  be: "Belgium",
  at: "Austria",
};

export default function Region({ content, page, news }) {
  const router = useRouter();
  const [_, setRegion] = useAtom(regionAtom);
  const [__, setUri] = useAtom(uriAction);
  const query = router.query?.region || "no-query";

  useEffect(() => {
    const regionName = regionMap[query];
    if (regionName) {
      setRegion(regionName);
      setUri(query);
    }
  }, [query, setRegion, setUri]);

  const getContent = (type) => content.find((item) => item.type === type);

  return (
    <Layout darkModeFooter={true} page={page} socials={getContent("socialMedia")}>
      <Hero content={getContent("homeHero")} />
      <Benefits content={getContent("homeBenefits")} />
      <Services content={getContent("homePortfolio")} />
      <Testimonials content={getContent("homeServices")} />
      <Awards content={getContent("homePartners")} />
      <div className="bg-secondary mb-5 pt-5">
        {news && (
          <BlogFragment
            content={getContent("committees")}
            images={getContent("homeBlogImages")}
            news={news}
          />
        )}
        <ContactCTA />
      </div>
    </Layout>
  );
}

export const getServerSideProps = async () => {
  const content = await fetchContent({
    components: [
      "homeHero",
      "homeBenefits",
      "homePartners",
      "homePortfolio",
      "homeServices",
      "homeBlogType",
      "homeBlogImages",
      "cookies",
      "urls",
      "socialMedia",
    ],
  });

  const getContent = (type) => content.find((item) => item.type === type);
  const page = getContent("cookies");

  let news = null;
  const blogType = getContent("homeBlogType")?.data?.items?.[0]?.fields?.type;

  if (blogType === "news") {
    const newsUrls = getContent("urls")?.data?.items?.[0]?.fields?.news;

    if (newsUrls) {
      const response = await fetchNews(newsUrls, 0);

      news = {
        items: (response.data || [])
          .map((item) => ({
            ...item,
            images: item?.release?.assets
              ? item.release.assets[0].asset.filter((a) => a.$.type === "gallery")
              : null,
          }))
          .filter(Boolean)
          .slice(0, 3),
      };
    }
  }

  return {
    props: { content, page, news },
  };
};

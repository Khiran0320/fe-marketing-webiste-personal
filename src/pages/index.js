import Awards from "@components/awards";
import Benefits from "@components/benefits";
import ContactCTA from "@components/contact-cta";
import Hero from "@components/hero";
import Layout from "@components/layout";
import Services from "@components/services";
import Testimonials from "@components/testimonials";
import BlogFragment from "@fragments/blog";
import { fetchNews } from "@lib/cision";
import { fetchContent } from "@lib/contenful";

export default function Home({ content, news, page }) {
  const getContent = (type) => content.find((item) => item.type === type);
  return (
    <Layout darkModeFooter={true} page={page}>
      <Hero content={getContent("homeHero")} />
      <Benefits content={getContent("homeBenefits")} />
      <Services content={getContent("homePortfolio")} />
      <Testimonials />
      <Awards content={getContent("homePartners")} />
      <div className="bg-secondary mb-5 pt-5">
        <BlogFragment content={news.items} />
        <ContactCTA />
      </div>
    </Layout>
  );
}

export const getStaticProps = async ({ params, query }) => {
  const content = await fetchContent({
    components: ["homeHero", "homeBenefits", "homePartners", "homePortfolio", "urls", "cookies"],
  });

  const getContent = (type) => content.find((item) => item.type === type);
  const urls = getContent("urls");
  const page = getContent("cookies");
  const newsUrls = urls.data.items[0].fields.news;
  const response = await fetchNews(newsUrls, 0);
  // map news items so we pull correct image assets as well
  const news = {
    items: response.data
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
    props: { content, news, page },
  };
};

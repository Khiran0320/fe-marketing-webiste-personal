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

export default function Home({ content, news }) {
  const getContent = (type) => content.find((item) => item.type === type);
  return (
    <Layout darkModeFooter={true}>
      <Hero content={getContent("homeHero")} />
      <Benefits content={getContent("homeBenefits")} />
      <Services />
      <Testimonials />
      <Awards />
      <div className="bg-secondary mb-5 pt-5">
        <BlogFragment content={news} />
        <ContactCTA />
      </div>
    </Layout>
  );
}

export const getStaticProps = async ({ params, query }) => {
  const content = await fetchContent({
    components: ["homeHero", "homeBenefits", "urls"],
  });

  const getContent = (type) => content.find((item) => item.type === type);
  const urls = getContent("urls");
  const newsUrls = urls.data.items[0].fields.news;
  let news = await fetchNews(newsUrls, 0);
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
    props: { content, news },
  };
};

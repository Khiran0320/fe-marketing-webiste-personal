import Awards from "@components/awards";
import Benefits from "@components/benefits";
import ContactCTA from "@components/contact-cta";
import Hero from "@components/hero";
import Layout from "@components/layout";
import Services from "@components/services";
import Testimonials from "@components/testimonials";
import BlogFragment from "@fragments/blog";
import { fetchContent } from "@lib/contenful";

export default function Home({ content, page }) {
  const getContent = (type) => content.find((item) => item.type === type);
  return (
    <Layout darkModeFooter={true} page={page}>
      <Hero content={getContent("homeHero")} />
      <Benefits content={getContent("homeBenefits")} />
      <Services content={getContent("homePortfolio")} />
      <Testimonials content={getContent("homeServices")} />
      <Awards content={getContent("homePartners")} />
      <div className="bg-secondary mb-5 pt-5">
        <BlogFragment content={getContent("homeBlogType")} images={getContent("homeBlogImages")} />
        <ContactCTA />
      </div>
    </Layout>
  );
}

export const getStaticProps = async () => {
  const content = await fetchContent({
    components: ["homeHero", "homeBenefits", "homePartners", "homePortfolio", "homeServices", "homeBlogType", "homeBlogImages", "cookies"],
  });

  const getContent = (type) => content.find((item) => item.type === type);
  const page = getContent("cookies");
  return {
    props: { content, page },
    revalidate: 300,
  };
};

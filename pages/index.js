import Awards from "@components/awards";
import Benefits from "@components/benefits";
import ContactCTA from "@components/contact-cta";
import Hero from "@components/hero";
import Layout from "@components/layout";
import Services from "@components/services";
import Testimonials from "@components/testimonials";
import BlogFragment from "@fragments/blog";
import { fetchContent } from "@lib/contenful";

export default function Home({ content }) {
  // get content
  const getContent = (type) => content.find((item) => item.type === type);
  return (
    <Layout>
      <Hero content={getContent("homeHero")} />
      <Benefits content={getContent("homeBenefits")} />
      <Services />
      <Testimonials />
      <Awards />
      <div className="bg-secondary mb-5 pt-5">
        <BlogFragment />
        <ContactCTA />
      </div>
    </Layout>
  );
}

export const getStaticProps = async ({ params, query }) => {
  const content = await fetchContent({
    components: ["homeHero", "homeBenefits"],
  });

  return {
    props: { content },
  };
};

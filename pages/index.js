import Awards from "../components/awards";
import Benefits from "../components/benefits";
import ContactCTA from "../components/contact-cta";
import Hero from "../components/hero";
import Layout from "../components/layout";
import Services from "../components/services";
import Testimonials from "../components/testimonials";
import BlogFragment from "../fragments/blog";

export default function Home() {
  return (
    <Layout>
      <Hero />
      <Benefits />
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

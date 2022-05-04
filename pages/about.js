import Awards from "../components/awards";
import Benefits from "../components/benefits";
import ContactCTA from "../components/contact-cta";
import HeroAbout from "../components/hero-about";
import Layout from "../components/layout";
import SocialMedia from "../components/social";
import Team from "../components/team";
import Testimonials from "../components/testimonials";

export default function About() {
  return (
    <Layout darkModeFooter={true}>
      <HeroAbout />
      <Benefits />
      <Testimonials />
      <Awards />
      <Team />
      <ContactCTA />
      <SocialMedia />
    </Layout>
  );
}

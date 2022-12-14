import Awards from "@components/awards";
import Benefits from "@components/benefits";
import ContactCTA from "@components/contact-cta";
import HeroAbout from "@components/hero-about";
import Layout from "@components/layout";
import SocialMedia from "@components/social";
import Team from "@components/team";
import Testimonials from "@components/testimonials";
import { getRegions } from "@utils/regions";
export default function About() {
  return (
    <Layout darkModeFooter={true} className="position-relative">
      <div className="position-absolute top-0 bottom-0 end-0 vw-100 w-100 bg-position-bottom-center bg-size-cover bg-repeat-0" style={{ filter: "grayscale(1)" }}>
        <div className="d-lg-none" style={{ height: "960px" }}></div>
        <div className="d-none d-lg-block" style={{ height: "768px" }}></div>
      </div>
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

export const getStaticProps = async () => {
  return {
    props: {},
    revalidate: 300,
  };
};

export async function getStaticPaths() {
  const regions = getRegions();

  let pathsWithRegions = regions.map((region) => ({ params: { region: region } })).flat();
  const paths = pathsWithRegions;
  return {
    paths,
    fallback: false,
  };
}

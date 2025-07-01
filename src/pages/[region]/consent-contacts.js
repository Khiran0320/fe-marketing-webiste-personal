import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { getRegions } from "@utils/regions";
import { fetchContent } from "@lib/contenful";
import Link from "next/link";
import { regionToURI } from "@utils/regionToURI";
import { regionAtom } from "@utils/atom";
import { useAtom } from "jotai";
import { useCallback, useEffect } from "react";
import Particles from "react-particles";
import { loadSlim } from "tsparticles-slim";

export default function Contacts({ content, socialContent }) {
  const [region, setRegion] = useAtom(regionAtom);
  const getContent = (type) => [socialContent].find((item) => item.type === type);
  useEffect(() => {
    setRegion(region);
  }, [region]);

  const particlesInit = useCallback(async engine => {
    await loadSlim(engine);
  }, []);

  return (
    <Layout darkModeFooter={true} socials={getContent("socialMedia")}>
      <div className="heading research position-relative" style={{ background: 'black' }}>
        <Particles id="tsparticles" url="/assets/particlesjs-config.json" init={particlesInit} />

      </div>
      <div className="position-relative pt-5">
        <div className="container position-relative text-center  pt-5 px-3">
          <h3>Contact Fineqia to know more information on our products</h3>
          <Link href={`/${regionToURI(region)}/contactFormPage`}  >
            <button className="button-orange">
              Contact
            </button>
          </Link>
        </div>
      </div>
    </Layout>
  );
}

export const getStaticProps = async () => {
  const response = await fetchContent({
    components: ["contact", "socialMedia"],
  });

  const getContent = (type) => response.find((item) => item.type === type);
  const content = getContent("contact");
  const socialContent = getContent("socialMedia");

  return {
    props: { content, socialContent },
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

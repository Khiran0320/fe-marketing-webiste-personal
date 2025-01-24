import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { fetchContent } from "@lib/contenful";
import { getRegions } from "@utils/regions";
import Head from "next/head";
const md = require("markdown-it")({
  html: true,
});


import { useCallback } from "react";
import Particles from "react-particles";
import { loadSlim } from "tsparticles-slim";

export default function HowToInvest({ content }) {
  const getContent = (type) => content.find((item) => item.type === type);
  const response = getContent("productsHowToInvest");
  const pageContent = response.data.items.map((item) => item.fields).sort((a, b) => a.sortOrder - b.sortOrder);

  const particlesInit = useCallback(async engine => {
    await loadSlim(engine);
  }, []);

  return (
    <>
      <Head>
        <title>Fineqia - Products - How to Invest</title>
      </Head>
      <Layout darkModeFooter={true} className="position-relative">
        <div className="position-relative pt-5">
          <div className="position-relative  pt-5">
            <div className="heading invest position-relative" style={{background: 'black'}}>
            <Particles id="tsparticles" url="/assets/particlesjs-config.json" init={particlesInit}/>
              <div className="overlay"></div>
              <div className="container position-relative">
                <div className="pt-3 dark-mode">
                  <Breadcrumb />
                </div>
                <h1 className="pb-3 pb-lg-4">How to Invest</h1>
              </div>
            </div>
            <div className="container position-relative pt-5 px-3">
              <section className="mt-4 mb-lg-5 mb-5 pt-lg-2 pb-5">
                {pageContent &&
                  pageContent.map((item) => {
                    return (
                      <>
                        <h1>{item.heading}</h1>
                        <div className="mb-4 prose" dangerouslySetInnerHTML={{ __html: md.render(item.content) }}></div>
                      </>
                    );
                  })}
              </section>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
}

export const getStaticProps = async () => {
  const content = await fetchContent({
    components: ["productsHowToInvest"],
  });

  return {
    props: { content },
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

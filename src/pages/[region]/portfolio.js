/* eslint-disable @next/next/no-img-element */
import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { fetchContent } from "@lib/contenful";
import { getRegions } from "@utils/regions";
import { useEffect, useState } from "react";

export default function Portfolio({ content }) {
  const [items, setItems] = useState(null);
  const [slogan, setSlogan] = useState(null);

  const getContent = (type) => content.find((item) => item.type === type);

  useEffect(() => {
    const response = getContent("homePortfolio");
    const pageResponse = getContent("cookies");
    const pageSlogan = pageResponse.data.items.find((i) => i.fields.id === "Portfolio").fields.content;
    const data = response.data.items.map((i) => i.fields).sort((a, b) => a.sortOrder - b.sortOrder);
    setItems(data);
    setSlogan(pageSlogan);
  }, [content]);

  return (
    <Layout darkModeFooter={true} socials={getContent("socialMedia")}>
      <div className="position-relative pt-5">
        <div className="position-absolute top-0 bottom-0 start-0 w-100 bg-position-bottom-center bg-size-cover bg-repeat-0" style={{ opacity: "0.2", filter: "grayscale(1)", backgroundImage: "url(assets/img/Fineqia_Abstract_Widescreen_33.png)" }}></div>

        <div className="container position-relative  pt-5 px-3">
          <Breadcrumb />
          <h1 className="pb-3 pb-lg-4 text-center">Our Portfolio</h1>
          <h5 className="pb-4 mb-1 mb-md-2 mb-lg-3 text-center" style={{ maxWidth: "640px", margin: "0 auto" }}>
            {slogan}
          </h5>

          <div className="row pb-5 mb-md-2 mb-lg-4 mb-xl-5">
            <section className="container pb-2 pb-lg-3">
              {items &&
                items.map((item, index) => {
                  return (
                    <div className="row pb-5 mb-md-4 mb-lg-5" key={index}>
                      <div className={`d-flex align-items-center align-content-center justify-content-center rellax col-md-6 pb-1 mb-3 pb-md-0 mb-md-0 ${index % 2 ? "order-md-2" : ""}`} data-rellax-percentage="0.5" data-rellax-speed="0.8" data-disable-parallax-down="md">
                        <img src={`${item.companyLogo.fields.file.url}`} className="rounded-3" width="400" height="200" alt="Image" />
                      </div>
                      <div className="rellax col-md-6 d-flex align-items-center align-content-center justify-content-center" data-rellax-percentage="0.5" data-rellax-speed="-0.6" data-disable-parallax-down="md">
                        <div className="ps-md-4 ms-md-2">
                          <h2 className="h3">{item.companyName}</h2>

                          <p className="d-md-none d-lg-block pb-3 mb-2 mb-md-3">{item.description.content[0].content[0].value}</p>
                          {item.linkUrl ? (
                            <a href={`${item.linkUrl}`} target="_blank" className="btn btn-outline-primary" rel="noreferrer">
                              Find out more
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  );
                })}
            </section>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export const getStaticProps = async () => {
  const content = await fetchContent({
    components: ["homePortfolio", "cookies", "socialMedia"],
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

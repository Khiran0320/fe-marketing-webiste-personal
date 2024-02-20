import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { fetchContent } from "@lib/contenful";
import { getRegions } from "@utils/regions";
import { useEffect, useState } from "react";
const md = require("markdown-it")({
  html: true,
});

export default function Services({ content }) {
  const [items, setItems] = useState("");
  const getContent = (type) => content.find((item) => item.type === type);
  useEffect(() => {
    const data = getContent("pageServices");
    const parsed = data.data.items.map((i) => i.fields).sort((a, b) => a.sortOrder - b.sortOrder);
    setItems(parsed);
  }, [content]);

  return (
    <Layout darkModeFooter={true} socials={getContent("socialMedia")}>
      <div className="position-relative pt-5">
        <div className="container position-relative  pt-5 px-3">
          <Breadcrumb />
        </div>
        <h1 className="container pb-4 mt-n1 mt-lg-0">Services</h1>
        <div className="zindex-1 position-absolute top-0 bottom-0 start-0 w-100 bg-position-bottom-center bg-size-cover bg-repeat-0" style={{ opacity: "0.2", filter: "grayscale(1)", backgroundImage: "url(assets/img/Fineqia_Abstract_Widescreen_33.png)" }}></div>

        {items &&
          items.map((item, index) => {
            return (
              <section key={index} className="container pt-2 pt-lg-3 pb-5 zindex-4 position-relative">
                <div className="row">
                  <div className={`${index % 2 ? "order-md-2" : ""} col-md-6 pb-2 pb-md-0 mb-4 mb-md-0`}>
                    <div className="pe-lg-5">
                      <img src={`https:${item.image.fields.file.url}`} width="520" height="350" className="rounded-3" alt="Image" />
                    </div>
                  </div>
                  <div className="col-md-6  d-flex align-items-center">
                    <div className="col-md-12">
                      <h2 className="h3 mb-sm-4">{item.heading}</h2>
                      <div className="row row-cols-1 row-cols-sm-1 g-0">
                        <div className="col d-flex align-items-center">
                          <div className="prose" dangerouslySetInnerHTML={{ __html: md.render(item.description) }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
      </div>
    </Layout>
  );
}

export const getStaticProps = async () => {
  const content = await fetchContent({
    components: ["pageServices", "socialMedia"],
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

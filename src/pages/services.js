import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { fetchContent } from "@lib/contenful";
import Image from "next/image";
import { useEffect, useState } from "react";
var md = require("markdown-it")();

export default function Services({ content }) {
  const [items, setItems] = useState("");

  useEffect(() => {
    const getContent = (type) => content.find((item) => item.type === type);
    const data = getContent("pageServices");
    const parsed = data.data.items.map((i) => i.fields).sort((a, b) => a.sortOrder - b.sortOrder);
    console.log(parsed);
    setItems(parsed);
  }, [content]);

  return (
    <Layout darkModeFooter={true}>
      <div className="position-relative pt-5  ">
        <div className="position-absolute top-0 bottom-0 start-0 w-100 bg-position-bottom-center bg-size-cover bg-repeat-0" style={{ opacity: "0.2", filter: "grayscale(1)", backgroundImage: "url(assets/img/Fineqia_Abstract_Widescreen_33.png)" }}>
          <div className="d-lg-none" style={{ height: "960px" }}></div>
          <div className="d-none d-lg-block" style={{ height: "768px" }}></div>
        </div>

        <div className="container position-relative zindex-5 pt-5 px-3">
          <Breadcrumb />
        </div>
        <h1 className="container pb-4 mt-n1 mt-lg-0">Services</h1>

        {items &&
          items.map((item, index) => {
            return (
              <section key={index} className="container pt-2 pt-lg-3 pb-5">
                <div className="row">
                  <div className={`${index % 2 ? "order-md-2" : ""} col-md-6 pb-2 pb-md-0 mb-4 mb-md-0`}>
                    <div className="pe-lg-5">
                      <Image src={`https:${item.image.fields.file.url}`} width="520" height="350" className="rounded-3" alt="Image" />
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

        {/* <section className="container pt-2 pt-lg-3 pb-5">
          <div className="row">
            <div className="col-md-6 pb-2 pb-md-0 mb-4 mb-md-0">
              <div className="pe-lg-5">
                <Image src="/assets/img/services/service01.jpg" width="510" height="462" className="rounded-3" alt="Image" />
              </div>
            </div>
            <div className="col-md-6">
              {lines &&
                lines
                  .sort((a, b) => a.sortOrder - b.sortOrder)
                  .map((line, index) => {
                    return (
                      <div key={index} className="col-md-12">
                        <h2 className="h3 mb-sm-4">{line.businessLine}</h2>

                        <div className="row row-cols-1 row-cols-sm-1 g-0">
                          <div className="col d-flex align-items-center">
                            <p>{line.description.content[0].content[0].value}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
            </div>
          </div>
        </section> */}

        {/* <section className="container pt-2 pt-lg-3 pb-5">
          <div className="row">
            <div className="col-md-6 order-md-2 pb-2 pb-md-0 mb-4 mb-md-0">
              <div className="ps-lg-5">
                <Image src="/assets/img/services/service02.jpg" width="510" height="462" className="rounded-3" alt="Image" />
              </div>
            </div>
            <div className="col-md-6 ordr-md-1">
              <h2 className="h3 mb-sm-4">Products</h2>
              <div className="prose prose:slate">
                <ul>
                  {products &&
                    products
                      .sort((a, b) => a.sortOrder - b.sortOrder)
                      .map((product, index) => {
                        return (
                          <li key={index} className="col-md-12">
                            <span className="mb-sm-4 fw-bold">{product.productName}</span>
                            <p>{product.description.content[0].content[0].value}</p>
                          </li>
                        );
                      })}
                </ul>
              </div>
            </div>
          </div>
        </section>  */}
      </div>
    </Layout>
  );
}

export const getStaticProps = async () => {
  const content = await fetchContent({
    components: ["pageServices"],
  });

  return {
    props: { content },
    revalidate: 300,
  };
};

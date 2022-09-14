import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { fetchContent } from "@lib/contenful";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Services({ content }) {
  const [lines, setLines] = useState("");
  const [products, setProducts] = useState("");
  useEffect(() => {
    const getContent = (type) => content.find((item) => item.type === type);
    let servicesBusinessLines = getContent("servicesBusinessLines");
    let servicesProducts = getContent("servicesProducts");
    servicesBusinessLines = servicesBusinessLines.data.items.map((i) => i.fields);
    servicesProducts = servicesProducts.data.items.map((i) => i.fields);
    setLines(servicesBusinessLines);
    setProducts(servicesProducts);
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

        <section className="container mb-md-3 mb-lg-5 pb-5">
          <div className="row">
            <div className="col-md-6 pb-2 pb-md-0 mb-4 mb-md-0">
              <div className="pe-lg-5">
                <Image src="/assets/img/services/service01.jpg" width="510" height="462" className="rounded-3" alt="Image" />
              </div>
            </div>
            <div className="col g-5">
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
        </section>

        <section className="container pt-2 pt-lg-3 pb-5">
          <div className="row">
            <div className="col-md-6 order-md-2 pb-2 pb-md-0 mb-4 mb-md-0">
              <div className="ps-lg-5">
                <Image src="/assets/img/services/service02.jpg" width="510" height="462" className="rounded-3" alt="Image" />
              </div>
            </div>
            <div className="col-md-6 ordr-md-1">
              <h2 className="h3 mb-sm-4">Products</h2>
              <p>Fineqia provides a UK platform and associated services to support security issuances and manage administration of debt securities such as bonds. It acts as a broker bringing an issuing company&apos;s bonds to market, distributing and marketing such bonds, as well as transparently highlighting the risks and objectively outlining opportunities involved.</p>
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
        </section>
      </div>
    </Layout>
  );
}

export const getStaticProps = async () => {
  const content = await fetchContent({
    components: ["servicesBusinessLines", "servicesProducts"],
  });

  return {
    props: { content },
    // revalidate: 10,
  };
};

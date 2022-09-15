import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { fetchContent } from "@lib/contenful";
import { useEffect, useState } from "react";

export default function Portfolio({ content }) {
  const [items, setItems] = useState(null);
  useEffect(() => {
    const getContent = (type) => content.find((item) => item.type === type);
    const response = getContent("homePortfolio");
    const data = response.data.items.map((i) => i.fields);
    setItems(data);
    console.log(data);
  }, [content]);
  return (
    <Layout darkModeFooter={true}>
      <div className="position-relative pt-5">
        <div className="container position-relative zindex-5 pt-5 px-3">
          <Breadcrumb />
          <h1 className="pb-3 pb-lg-4"></h1>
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

                          <p className="d-md-none d-lg-block pb-3 mb-2 mb-md-3">Malesuada eu cursus natoque purus ipsum nunc, velit cras tellus. Maecenas viverra pellentesque at ultrices purus vitae quis erat volutpat. Turpis auctor neque bibendum id pellentesque ut egestas. Donec ut faucibus nisl nec at purus. Cursus vel gravida gravida purus varius feugiat.Semper mauris id adipiscing est. Nam leo rutrum gravida curabitur at vel risus.</p>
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
    components: ["homePortfolio"],
  });

  return {
    props: { content },
  };
};

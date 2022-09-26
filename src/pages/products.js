import Layout from "@components/layout";
import { fetchContent } from "@lib/contenful";

export default function Products({ content }) {
  const data = content.data.items[0].fields;

  return (
    <Layout darkModeFooter={true}>
      <div className="position-relative pt-5" style={{ marginTop: "10rem" }}>
        <div className="container position-relative zindex-5 pt-5 px-3">
          <div className="mb-5">
            <section className="container pb-5 mb-md-3 mb-lg-5">
              <div className="row align-items-center">
                <div className="col-xl-5 col-md-6 offset-xl-1 order-md-1 text-center text-md-start mb-3 mb-sm-0">
                  <h2 className="h4 text-primary mb-2">{data.productsGeneralHeading}</h2>
                  <h1 className="mb-4">{data.productsHeading}</h1>
                  <p className="fs-xl d-md-none d-lg-block pb-2 pb-md-4 mb-lg-3">{data.productsGeneralDescription.content[0].content[0].value}</p>
                  <a href="#" className="btn btn-primary shadow-primary btn-lg">
                    Explore our products
                  </a>
                </div>
                <div className="col-md-6 order-md-2">
                  <img src={data.productsGeneralImage.fields.file.url} alt="Image" />
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export const getStaticProps = async () => {
  let content = await fetchContent({
    components: ["productsHome"],
  });
  const getContent = (type) => content.find((item) => item.type === type);
  content = getContent("productsHome");

  return {
    props: { content },
    revalidate: 300,
  };
};

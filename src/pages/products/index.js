import Layout from "@components/layout";
import { fetchContent } from "@lib/contenful";
import Image from "next/image";
import Link from "next/link";
const md = require("markdown-it")({
  html: true,
});

export default function Products({ content }) {
  const data = content.data.items[0].fields;
  // console.log(data);
  return (
    <Layout darkModeFooter={true}>
      <div className="position-relative pt-5" style={{ marginTop: "10em" }}>
        <div className="container position-relative  pt-5 px-3">
          <div className="mb-5">
            <section className="container pb-5 mb-md-3 mb-lg-5">
              <div className="row align-items-center justify-content-center">
                <div className="col-md-6 order-md-1 mx-5 text-center text-md-start mb-3 mb-sm-0">
                  <img className="position-absolute animated-bg" src="/assets/animate.svg" alt="image" />
                  <h1 className="mb-4  white">{data.productsGeneralHeading}</h1>
                  <p className="fs-xl d-md-none d-lg-block pb-2 pb-md-4 mb-lg-3">{data.productsGeneralDescription.content[0].content[0].value}</p>
                  <a href="#" className="btn btn-primary shadow-primary btn-lg">
                    Explore our products
                  </a>
                </div>
              </div>
            </section>

            <section className="container py-5 mt-2 mt-md-4 mt-lg-5">
              <h2 className="h1 text-center pt-2 pt-md-3 pb-4 mb-2 mb-lg-3">{data.productsHeading}</h2>
              <div className="products-intro">
                {data &&
                  data.productsList.map((product, index) => {
                    return (
                      <div className="swiper-slide" key={index}>
                        {/* TODO: once content is there make it a correct link */}
                        <Link href={`/${product.productIdName}`} passHref>
                          <div className="card card-portfolio">
                            <div className="card-img">
                              <Image src="/assets/img/landing/intro/hero/bg.jpg" width={338} height={211} layout="responsive" alt="Image" />
                            </div>
                            <div className="card-body">
                              <p className="lead mb-2">{product}</p>
                              {/* <div className="card-portfolio-meta"> */}
                              <div className="card-meta">
                                <span className="text-muted">
                                  <table>
                                    <tbody>
                                      <tr>
                                        <td>Fees</td>
                                        <td>1.49% per annum</td>
                                      </tr>
                                      <tr>
                                        <td>ISIN</td>
                                        <td>CH0454664001</td>
                                      </tr>
                                      <tr>
                                        <td>WKN</td>
                                        <td>A2T64E</td>
                                      </tr>
                                      <tr>
                                        <td>Bloomberg</td>
                                        <td>ABTC SW</td>
                                      </tr>
                                      <tr>
                                        <td>Lending</td>
                                        <td>No</td>
                                      </tr>
                                    </tbody>
                                  </table>
                                </span>
                              </div>
                            </div>
                          </div>
                        </Link>
                      </div>
                    );
                  })}
              </div>
            </section>
            <section className="container py-1 mt-2 mt-md-4 mt-lg-5 mb-xl-2">
              <h2 className="h1 text-center pt-2 pt-md-3 pb-4 mb-2 mb-lg-3">Products Partners</h2>
              <div className="partners">
                {data &&
                  data.productGeneralPartners.map((partner, index) => {
                    return (
                      <div className="single-partner" key={index}>
                        <Image src={`https:${partner.fields.file.url}`} alt={partner.fields.title} width={250} height={280} layout="responsive" />
                      </div>
                    );
                  })}
              </div>
            </section>
          </div>
        </div>
        <hr />
        <footer className="footer pb-4 pt-5 bg-secondary">
          <div className="container">
            <div className="row">
              <div className="prose prose-slate" dangerouslySetInnerHTML={{ __html: md.render(data.productsGeneralDisclaimer || "") }}></div>
            </div>
          </div>
        </footer>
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

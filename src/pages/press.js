import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";

// contentful
import { fetchContent } from "@lib/contenful";

export default function Press({ content }) {
  const getContent = (type) => content.find((item) => item.type === type);
  const response = getContent("press");

  console.log(response.data.items);

  return (
    <Layout darkModeFooter={true}>
      <div className="position-relative pt-5">
        <div className="container position-relative zindex-5 pt-5 px-3">
          <Breadcrumb />

          <div className="row align-items-end gy-3 mb-4 pb-lg-3 pb-1">
            <div className="col-lg-4 col-md-4">
              <h1 className="mb-2 mb-md-0">Press</h1>
            </div>
          </div>

          <section className="mb-lg-5">
            {response.data.items
              ? response.data.items
                  .sort((a, b) => Date.parse(new Date(b.fields.date)) - Date.parse(new Date(a.fields.date)))
                  .map((item, index) => {
                    return (
                      <article className="card border-0 shadow-sm overflow-hidden mb-4" key={index.toString()}>
                        <div className="row g-0">
                          <div className="col-sm-12">
                            <div className="card-body">
                              <div className="d-flex align-items-center mb-3">
                                <a href="#" className="badge fs-sm text-nav bg-secondary text-decoration-none">
                                  Company
                                </a>
                                <span className="fs-sm text-muted border-start ps-3 ms-3">{new Date(item.fields.date).toDateString()}</span>
                              </div>
                              <h3 className="h4">{item.fields.heading}</h3>
                              <p>{item.fields.content.content[0].content[0].value}</p>
                              <hr className="my-4"></hr>
                              <div className="d-flex justify-content-end">
                                <a href={item.fields.link} target="_blank" className="d-flex justify-content-end fw-bold text-dark text-decoration-none me-3" rel="noreferrer">
                                  Read More
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })
              : "no press data found"}
          </section>
        </div>
      </div>
    </Layout>
  );
}

export const getStaticProps = async ({ params, query }) => {
  const content = await fetchContent({
    components: ["press"],
  });

  return {
    props: { content },
    revalidate: 300,
  };
};

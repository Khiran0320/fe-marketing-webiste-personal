import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { getRegions } from "@utils/regions";
// contentful
import { fetchContent } from "@lib/contenful";

export default function Press({ content }) {
  const getContent = (type) => content.find((item) => item.type === type);
  const response = getContent("press");

  return (
    <Layout darkModeFooter={true} socials={getContent("socialMedia")}>
      <div className="position-relative pt-5  ">
        <div className="position-absolute top-0 bottom-0 start-0 w-100 bg-position-bottom-center bg-size-cover bg-repeat-0" style={{ opacity: "0.2", filter: "grayscale(1)", backgroundImage: "url(assets/img/Fineqia_Abstract_Widescreen_33.png)" }}>
          <div className="d-lg-none" style={{ height: "960px" }}></div>
          <div className="d-none d-lg-block" style={{ height: "768px" }}></div>
        </div>
        <div className="container position-relative  pt-5 px-3">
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
                            <div className="card-header">
                              <span className={`fs-sm border-end text-muted bold prs-3`}>{new Date(item.fields.date).toDateString()}</span>
                              <span className={`fs-sm ms-3 text-muted bold prs-3`}>
                                <span style={{ color: "#f99172" }}>{item.fields.link.includes("https") ? new URL(item.fields.link).hostname.replace("www.", "") : ""}</span>
                              </span>
                            </div>
                            <div className="card-body">
                              <h3 className="h4">{item.fields.heading}</h3>
                              <p>{item.fields.content?.content[0].content[0].value}</p>
                              <hr className="my-4"></hr>
                              <div className="d-flex press-footer">
                                <div className="extra-info">
                                  {item?.fields?.tags?.map((tag, index) => {
                                    return (
                                      <span key={tag} href="#" className={` ${index !== 0 ? "ms-3" : null} badge fs-sm text-nav bg-accent text-decoration-none`}>
                                        {tag.replace(/-/g, " ")}
                                      </span>
                                    );
                                  })}
                                </div>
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
    components: ["press", "socialMedia"],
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

import ContactCTA from "@components/contact-cta";
import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { getRegions } from "@utils/regions";
// contentful
import { fetchContent } from "@lib/contenful";
import { useEffect, useState } from "react";

export default function Management({ content }) {
  const [users, setUsers] = useState(null);
  const [selectedMember, setSelectedMemeber] = useState(null);

  function setMember(text) {
    setSelectedMemeber(text);
  }

  const getContent = (type) => content.find((item) => item.type === type);

  useEffect(() => {
    const response = getContent("aboutManagement");
    setUsers(response.data);
  }, [content]);

  return (
    <Layout darkModeFooter={true} className="position-relative" socials={getContent("socialMedia")}>
      <div className="position-absolute header-logo-zindex top-0 bottom-0 end-0 vw-100 w-100 bg-position-bottom-center bg-size-cover bg-repeat-0" style={{ filter: "grayscale(1)" }}>
        <div className="d-lg-none" style={{ height: "960px" }}></div>
        <div className="d-none d-lg-block" style={{ height: "768px" }}></div>
      </div>
      <div className="position-relative pt-5">
        <div className="container position-relative pt-5 px-3">
          <Breadcrumb />
          <div style={{ marginTop: "-50px" }}>
            <section className="container py-5 my-md-3 my-lg-5">
              <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-3 g-4">
                {users && users.items
                  ? users.items
                    .sort((a, b) => a.fields.sortOrder - b.fields.sortOrder)
                    .map((item) => {
                      return (
                        <div className="col" key={item.fields.name}>
                          <div className="card card-hover border-0  bg-transparent">
                            <div className="position-relative">
                              <div className="flip-card ">
                                <div className="flip-card-inner ">
                                  <div className="flip-card-front">
                                    <img
                                      alt={item.fields.name}
                                      src={`https://${item.fields.image?.fields.file.url}`}
                                      className="rounded-3 team-avatar-image img-fluid"
                                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                    />
                                  </div>
                                  <div className="flip-card-back">
                                    {item.fields.description.content[0].content[0].value}
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="card-body text-center p-3">
                              <h3 className="fs-lg fw-semibold pt-1 mb-2">{item.fields.name}</h3>
                              <p className="fs-sm mb-0">{item.fields.position}</p>
                              <button
                                type="button"
                                onClick={() => setMember(item.fields.description.content[0].content[0].value)}
                                className="mt-2 btn btn-outline-secondary"
                                data-bs-toggle="modal"
                                data-bs-target="#modalId"
                              >
                                Read More
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  : null}
              </div>
            </section>
          </div>
          <ContactCTA />
        </div>
      </div>
      <div className="modal fade" id="modalId" tabIndex="-1" role="dialog">
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content">{selectedMember}</div>
        </div>
      </div>
    </Layout>
  );
}

export const getStaticProps = async () => {
  const content = await fetchContent({
    components: ["aboutManagement", "socialMedia"],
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

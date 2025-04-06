import ContactCTA from "@components/contact-cta";
import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { fetchContent } from "@lib/contenful";
import { getRegions } from "@utils/regions";
import { useEffect, useState } from "react";

export default function Advisory({ content }) {
  const [users, setUsers] = useState(null);
  const [selectedMember, setSelectedMemeber] = useState(null);

  function setMember(text) {
    setSelectedMemeber(text);
  }

  const getContent = (type) => content.find((item) => item.type === type);

  useEffect(() => {
    const response = getContent("aboutAdvisory");
    setUsers(response.data);
  }, [content]);

  return (
    <Layout darkModeFooter={true} className="position-relative" socials={getContent("socialMedia")}>
      <div
        className="position-absolute header-logo-zindex top-0 bottom-0 end-0 vw-100 w-100 bg-position-bottom-center bg-size-cover bg-repeat-0"
        style={{ filter: "grayscale(1)" }}
      >
        <div className="d-lg-none" style={{ height: "960px" }}></div>
        <div className="d-none d-lg-block" style={{ height: "768px" }}></div>
      </div>

      <div className="position-relative pt-5">
        <div className="container position-relative pt-5 px-3">
          <Breadcrumb />
          <div style={{ marginTop: "-50px" }}>
            <section className="container py-5 my-md-3 my-lg-5">
              <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4">
                {users?.items
                  ?.sort((a, b) => a.fields.sortOrder - b.fields.sortOrder)
                  .map((item) => (
                    <div className="col d-flex" key={item.fields.name}>
                      <div className="card card-hover border-0 bg-transparent w-100 h-100">
                        <div className="position-relative overflow-hidden rounded-3" style={{ aspectRatio: "1/1" }}>
                          <img
                            alt={item.fields.name}
                            src={`https://${item.fields.image?.fields.file.url}`}
                            className="w-100 h-100 object-fit-cover team-avatar-image"
                          />
                          <div className="card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3">
                            <span className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25 rounded-3"></span>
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
                  ))}
              </div>
            </section>
          </div>
          <ContactCTA />
        </div>
      </div>

      {/* Modal */}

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
    components: ["aboutAdvisory", "socialMedia"],
  });

  return {
    props: { content },
    revalidate: 300,
  };
};

export async function getStaticPaths() {
  const regions = getRegions();
  const paths = regions.map((region) => ({ params: { region } }));
  return {
    paths,
    fallback: false,
  };
}

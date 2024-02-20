/* eslint-disable @next/next/no-img-element */

import Link from "next/link";

export default function Services({ content }) {
  let items = content ? content.data.items : [];
  items = items
    .sort((a, b) => a.fields.sortOrder - b.fields.sortOrder)
    .map((item) => item.fields)
    .filter((i) => i.type !== "indirect");

  return (
    <section className="container mb-5 pb-2 pb-md-4 pb-lg-5">
      <div className="card border-0 bg-secondary p-md-5 px-sm-2 pt-4 pb-3">
        <div className="card-body mx-auto" style={{ maxWidth: "860px" }}>
          <h2 className="h1 mb-4 text-center">Our Portfolio</h2>

          <div className="accordion" id="accordion-services">
            {/* Item */}
            {items &&
              items.map((item, index) => {
                return (
                  <div key={index} className="accordion-item border-0 rounded-3 shadow-sm mb-3">
                    <h3 className="accordion-header" id={`heading-${index}`}>
                      <button className="accordion-button fs-xl shadow-none rounded-3" type="button" data-bs-toggle="collapse" data-bs-target={`#collapse-${index}`} aria-expanded="true" aria-controls={`collapse-${index}`}>
                        {item.companyName}
                      </button>
                    </h3>
                    <div className={`accordion-collapse collapse ${index === 0 ? "show" : "hide"}`} id={`collapse-${index}`} aria-labelledby={`heading-${index}`} data-bs-parent="#accordion-services">
                      <div className="accordion-body pt-0">
                        <div className="d-flex flex-md-row  flex-column align-items-md-center">
                          <img src={item.companyLogo.fields.file.url} width="200" height="200" alt="Digital Marketing" className="me-md-4 mb-md-0 mb-3" />
                          <div className="ps-md-3">
                            <p className="mb-0">{item.description.content[0].content[0].value}</p>
                          </div>
                        </div>
                        <div className="d-flex flex-md-row align-items-md-end justify-content-md-end w-100">
                          {item.linkUrl ? (
                            <Link href={item.linkUrl} passHref>
                              <a target="_blank" className="btn btn-sx flex-shrink-0 me-md-4 mb-md-3 mt-md-3 mb-sm-4 mb-5 p-0" style={{ color: "purple" }}>
                                Find out more
                              </a>
                            </Link>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </section>
  );
}

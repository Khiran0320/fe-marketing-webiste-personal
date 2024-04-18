/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Link from "next/link";
import { useEffect, useState } from "react";
import { blogPosts } from "../utils/block.mock";

const truncate = (str, len) => str.slice?.(0, len) + "...";

export default function BlogFragment({ content, images, news }) {
  const [items, setItems] = useState(null);
  const [assets, setAssets] = useState(null);

  useEffect(() => {
    const type = content.data.items[0].fields.type;
    const assets = images.data.items
      .map((i) => ({
        sortOrder: i.fields.sortOrder,
        asset: i.fields.image.fields.file.url,
      }))
      .sort((a, b) => a.sortOrder - b.sortOrder);
    setAssets(assets);

    // TODO: debug loading blog content
    // TODO: debug loading blog content
    const loadContent = async (type) => {
      if (type === "press") {
        const hasSubdomainProd = window.location.hostname === "www.fineqia.com";
        const contentItems = await fetch(`${hasSubdomainProd ? `https://www.fineqia.com/api/` : process.env.NEXT_PUBLIC_API_URL}loader?needs=${type}`);
        const hasSubdomainProd = window.location.hostname === "www.fineqia.com";
        const contentItems = await fetch(`${hasSubdomainProd ? `https://www.fineqia.com/api/` : process.env.NEXT_PUBLIC_API_URL}loader?needs=${type}`);
        const content = await contentItems.json();

        const first = content.data
          .map((i) => i.fields)
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
          .slice(0, 3);
        setItems(first);
      } else {
        // let items = news.items.map((item) => item.release).filter(Boolean);
        // if (items.length === 0) items = blogPosts;
        setItems(blogPosts);
        // let items = news.items.map((item) => item.release).filter(Boolean);
        // if (items.length === 0) items = blogPosts;
        setItems(blogPosts);
      }
    };

    loadContent(type);
  }, [content.data.items, images, news]);

  return (
    <section className="container mb-5 py-lg-5">
      <h2 className="h1 mb-4 pb-3 text-center">Latest News</h2>
      {items && items.length > 0 && items[0] && items[1] && items[2] && items[1].url && items[2].url && items[0].url && items[0].content ? (
      {items && items.length > 0 && items[0] && items[1] && items[2] && items[1].url && items[2].url && items[0].url && items[0].content ? (
        <div className="row">
          <div className="col-lg-5 col-12 mb-lg-0 mb-4">
            <article className="card h-100 border-0 shadow-sm">
              <div className="position-relative">
                <img src={`https:${assets[0].asset}`} className="card-img-top" alt="Image" />\
              </div>
              <div className="card-body pb-4">
                <div className="d-flex align-items-center justify-content-left mb-3">
                  <span className="fs-sm text-muted border-end pe-2">{new Date(items[0].date).toDateString()}</span>
                  <span className="ps-2 fs-sm" style={{ color: "#f99172" }}>
                    {new URL(items[0].link).hostname.replace("www.", "")}
                  </span>
                </div>
                <h3 className="h5 mb-0">{items[0].heading}</h3>
                <div className="mt-2 pb-5" dangerouslySetInnerHTML={{ __html: truncate(items[0].content.content[0].content[0].value, 150) }}></div>
              </div>
              <Link
                href={{
                  pathname: `/article`,
                  query: `id=${items[0].id[0]}`,
                }}
                passHref
                legacyBehavior
             >
                <a className="read-more-home d-flex justify-content-end fw-bold text-dark text-decoration-none me-3" rel="noreferrer">
                  Read More
                </a>
              </Link>
              <Link
                href={{
                  pathname: `/article`,
                  query: `id=${items[0].id[0]}`,
                }}
                passHref
              >
                <a className="read-more-home d-flex justify-content-end fw-bold text-dark text-decoration-none me-3" rel="noreferrer">
                  Read More
                </a>
              </Link>
            </article>
          </div>
          <div className="col">
            <article className="card border-0 shadow-sm overflow-hidden mb-4">
              <div className="row g-0">
                <div className="col-sm-5 position-relative bg-position-center bg-repeat-0 bg-size-cover" style={{ backgroundImage: "url(" + `https:${assets[1].asset}` + ")", minHeight: "15rem" }}></div>
                <div className="col-sm-7">
                  <div className="card-body">
                    <div className="d-flex align-items-center mb-3">
                      <span className="fs-sm text-muted border-end pe-2">{new Date(items[1].date).toDateString()}</span>
                      <span className="ps-2 fs-sm" style={{ color: "#f99172" }}>
                        {new URL(items[1].link).hostname.replace("www.", "")}
                      </span>
                    </div>
                    <h3 className="h5">{items[1].heading}</h3>
                    <div className="mt-2 pb-5" dangerouslySetInnerHTML={{ __html: truncate(items[1].content.content[0].content[0].value, 150) }}></div>
                  </div>
                </div>
              </div>
              <Link
                href={{
                  pathname: `/article`,
                  query: `id=${items[1].id[0]}`,
                }}
                passHref
                legacyBehavior
              >
                <a className="read-more-home d-flex justify-content-end fw-bold text-dark text-decoration-none me-3" rel="noreferrer">
                  Read More
                </a>
              </Link>
              <Link
                href={{
                  pathname: `/article`,
                  query: `id=${items[1].id[0]}`,
                }}
                passHref
              >
                <a className="read-more-home d-flex justify-content-end fw-bold text-dark text-decoration-none me-3" rel="noreferrer">
                  Read More
                </a>
              </Link>
            </article>

            <article className="card border-0 shadow-sm overflow-hidden">
              <div className="row g-0">
                <div className="col-sm-5 position-relative bg-position-center bg-repeat-0 bg-size-cover" style={{ backgroundImage: "url(" + `https:${assets[2].asset}` + ")", minHeight: "15rem" }}></div>
                <div className="col-sm-7">
                  <div className="card-body">
                    <div className="d-flex align-items-center mb-3">
                      <span className="fs-sm text-muted border-end pe-2">{new Date(items[2].date).toDateString()}</span>
                      <span className="ps-2 fs-sm" style={{ color: "#f99172" }}>
                        {new URL(items[2].link).hostname.replace("www.", "")}
                      </span>
                    </div>
                    <h3 className="h5">{items[2].heading}</h3>
                    <div className="mt-2 pb-5" dangerouslySetInnerHTML={{ __html: truncate(items[2].content.content[0].content[0].value, 150) }}></div>
                  </div>
                </div>
              </div>
              <Link
                href={{
                  pathname: `/article`,
                  query: `id=${items[0].id[0]}`,
                }}
                passHref
                legacyBehavior
              >
                <a className="read-more-home d-flex justify-content-end fw-bold text-dark text-decoration-none me-3" rel="noreferrer">
                  Read More
                </a>
              </Link>
              <Link
                href={{
                  pathname: `/article`,
                  query: `id=${items[0].id[0]}`,
                }}
                passHref
              >
                <a className="read-more-home d-flex justify-content-end fw-bold text-dark text-decoration-none me-3" rel="noreferrer">
                  Read More
                </a>
              </Link>
            </article>
          </div>
        </div>
      ) : (
        items && (
          <div className="row">
            <div className="col-lg-5 col-12 mb-lg-0 mb-4">
              <article className="card h-100 border-0 shadow-sm">
                <div className="position-relative">
                  <img
                    src={`https://images.ctfassets.net/f7s89bi4a9se/3zquo9g0Dx7eihnXYAm5NN/90e88fc82a7db85336fd5d784b8081e3/headway-F2KRf_QfCqw-unsplash.jpg
`}
                    className="card-img-top"
                    alt="Image"
                  />
                </div>
                <div className="card-body pb-4">
                  <div className="d-flex align-items-center justify-content-left mb-3">
                    <span className="fs-sm text-muted border-end pe-2">{new Date(items[0]?.releaseDate).toDateString()}</span>
                    <span className="fs-sm text-muted border-end pe-2">{new Date(items[0]?.releaseDate).toDateString()}</span>
                    <span className="ps-2 fs-sm" style={{ color: "#f99172" }}>
                      {new URL(items[0].url).hostname.replace("www.", "")}
                    </span>
                  </div>
                  <h3 className="h5 mb-0">{items[0].headline}</h3>
                  <div className="mt-2 pb-5" dangerouslySetInnerHTML={{ __html: truncate(items[0].summary[0], 150) }}></div>
                </div>
                <Link
                  href={{
                    pathname: `/article`,
                    query: `id=${items[0].id[0]}`,
                  }}
                  legacyBehavior
                  passHref
                >
                  <a className="read-more-home d-flex justify-content-end fw-bold text-dark text-decoration-none me-3" rel="noreferrer">
                    Read More
                  </a>
                </Link>
                <Link
                  href={{
                    pathname: `/article`,
                    query: `id=${items[0].id[0]}`,
                  }}
                  passHref
                >
                  <a className="read-more-home d-flex justify-content-end fw-bold text-dark text-decoration-none me-3" rel="noreferrer">
                    Read More
                  </a>
                </Link>
              </article>
            </div>
            <div className="col">
              <article className="card border-0 shadow-sm overflow-hidden mb-4">
                <div className="row g-0">
                  <div className="col-sm-5 position-relative bg-position-center bg-repeat-0 bg-size-cover" style={{ backgroundImage: "url(" + `https:${assets[1].asset}` + ")", minHeight: "15rem" }}></div>
                  <div className="col-sm-7">
                    <div className="card-body">
                      <div className="d-flex align-items-center mb-3">
                        <span className="fs-sm text-muted border-end pe-2">{new Date(items[1]?.releaseDate).toDateString()}</span>
                        <span className="fs-sm text-muted border-end pe-2">{new Date(items[1]?.releaseDate).toDateString()}</span>
                        <span className="ps-2 fs-sm" style={{ color: "#f99172" }}>
                          {new URL(items[1].url).hostname.replace("www.", "")}
                        </span>
                      </div>
                      <h3 className="h5">{items[1].headline}</h3>
                      <div className="mt-2 pb-5" dangerouslySetInnerHTML={{ __html: truncate(items[1].summary[0], 150) }}></div>
                    </div>
                  </div>
                </div>
                <Link
                  href={{
                    pathname: `/article`,
                    query: `id=${items[1].id[0]}`,
                  }}
                  passHref
                  legacyBehavior
                >
                  <a className="read-more-home d-flex justify-content-end fw-bold text-dark text-decoration-none me-3" rel="noreferrer">
                    Read More
                  </a>
                </Link>
                <Link
                  href={{
                    pathname: `/article`,
                    query: `id=${items[1].id[0]}`,
                  }}
                  passHref
                >
                  <a className="read-more-home d-flex justify-content-end fw-bold text-dark text-decoration-none me-3" rel="noreferrer">
                    Read More
                  </a>
                </Link>
              </article>

              <article className="card border-0 shadow-sm overflow-hidden">
                <div className="row g-0">
                  <div className="col-sm-5 position-relative bg-position-center bg-repeat-0 bg-size-cover" style={{ backgroundImage: "url(" + `https:${assets[2].asset}` + ")", minHeight: "15rem" }}></div>
                  <div className="col-sm-7">
                    <div className="card-body">
                      <div className="d-flex align-items-center mb-3">
                        <span className="fs-sm text-muted border-end pe-2">{new Date(items[2]?.releaseDate).toDateString()}</span>
                        <span className="fs-sm text-muted border-end pe-2">{new Date(items[2]?.releaseDate).toDateString()}</span>
                        <span className="ps-2 fs-sm" style={{ color: "#f99172" }}>
                          {new URL(items[2].url).hostname.replace("www.", "")}
                        </span>
                      </div>
                      <h3 className="h5">{items[2].headline}</h3>
                      <div className="mt-2 pb-5" dangerouslySetInnerHTML={{ __html: truncate(items[2].summary[0], 150) }}></div>
                    </div>
                  </div>
                </div>
                <Link
                  href={{
                    pathname: `/article`,
                    query: `id=${items[2].id[0]}`,
                  }}
                  legacyBehavior
                  passHref
                >
                  <a className="read-more-home d-flex justify-content-end fw-bold text-dark text-decoration-none me-3" rel="noreferrer">
                    Read More
                  </a>
                </Link>
                <Link
                  href={{
                    pathname: `/article`,
                    query: `id=${items[2].id[0]}`,
                  }}
                  passHref
                >
                  <a className="read-more-home d-flex justify-content-end fw-bold text-dark text-decoration-none me-3" rel="noreferrer">
                    Read More
                  </a>
                </Link>
              </article>
            </div>
          </div>
        )
      )}
    </section>
  );
}

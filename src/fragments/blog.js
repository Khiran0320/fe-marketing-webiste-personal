/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

export default function BlogFragment({ content }) {
  content = content
    .map((c) => c.release)
    .sort((a, b) => b.modified[0] - a.modified[0])
    .slice(0, 3);

  return (
    <section className="container mb-5 py-lg-5">
      <h2 className="h1 mb-4 pb-3 text-center">Latest News</h2>
      <div className="row">
        <div className="col-lg-5 col-12 mb-lg-0 mb-4">
          {/* Article */}
          <article className="card h-100 border-0 shadow-sm">
            <div className="card-body pb-4">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <span className="fs-sm text-muted">{new Date(content[0].releaseDate[0]).toDateString()}</span>
              </div>
              <h3 className="h5 mb-0">{content[0].headline[0]}</h3>
              <div className="mt-2" dangerouslySetInnerHTML={{ __html: content[0].summary[0] }}></div>
              <a href={content[0].url[0]} target="_blank" className="read-more-home d-flex justify-content-end fw-bold text-dark text-decoration-none me-3" rel="noreferrer">
                Read More
              </a>
            </div>
          </article>
        </div>
        <div className="col">
          {/* Article */}
          <article className="card border-0 shadow-sm overflow-hidden mb-4">
            <div className="row g-0">
              <div className="col-sm-7">
                <div className="card-body">
                  <div className="d-flex align-items-center mb-3">
                    <span className="fs-sm text-muted">{new Date(content[1].releaseDate[0]).toDateString()}</span>
                  </div>
                  <h3 className="h5">{content[1].headline[0]}</h3>
                </div>
              </div>
              <a href={content[1].url[0]} target="_blank" className="read-more-home d-flex justify-content-end fw-bold text-dark text-decoration-none me-3" rel="noreferrer">
                Read More
              </a>
            </div>
          </article>

          {/* Article */}
          <article className="card border-0 shadow-sm overflow-hidden">
            <div className="row g-0">
              <div className="col-sm-7">
                <div className="card-body">
                  <div className="d-flex align-items-center mb-3">
                    <span className="fs-sm text-muted">{new Date(content[2].releaseDate[0]).toDateString()}</span>
                  </div>
                  <h3 className="h5">{content[2].headline[0]}</h3>
                </div>
              </div>
              <a href={content[2].url[0]} target="_blank" className="read-more-home d-flex justify-content-end fw-bold text-dark text-decoration-none me-3" rel="noreferrer">
                Read More
              </a>
            </div>
          </article>
        </div>
        <div className="col-12 mt-4 pt-lg-4 pt-3 text-center">
          <Link href="/news" passHref>
            <a className="btn btn-lg btn-outline-primary w-sm-auto w-100">More news</a>
          </Link>
        </div>
      </div>
    </section>
  );
}

import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";

export default function Documents({ content }) {
  return (
    <Layout darkModeFooter={true} className="position-relative">
      <div className="position-relative pt-5">
        <div className="container position-relative  pt-5 px-3">
          <Breadcrumb />
          <h1 className="pb-3 pb-lg-4">Documents</h1>
          <div className="my-5 py-5 row">
            <aside className="col-lg-3 col-md-4 border-end">
              <div className="position-sticky top-0">
                <ul className="list-unstyled w-auto mb-0 py-3 doc-cat-list">
                  <li className="py-2 d-flex px-5 doc-cat">
                    <span>Fact sheets</span> <i className="bx bx-chevron-right"></i>
                  </li>
                  <li className="py-2 d-flex px-5 doc-cat">
                    <span>Documents</span> <i className="bx bx-chevron-right"></i>
                  </li>
                  <li className="py-2 d-flex px-5 doc-cat">
                    <span>Proposals</span> <i className="bx bx-chevron-right"></i>
                  </li>
                  <li className="py-2 d-flex px-5 doc-cat">
                    <span>KID</span> <i className="bx bx-chevron-right"></i>
                  </li>
                </ul>
              </div>
            </aside>
            <div className="col-md-8 col-lg-9 px-5 doc-contents">
              <h2 className="h2">Title</h2>
              <p>Please check back here for updates on our products including new series, support for forks or airdrops and relevant information about investor redemptions.</p>
              <ul className="list-unstyled w-auto mb-0">
                <li>1</li>
                <li>2</li>
                <li>3</li>
                <li>4</li>
                <li>5</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

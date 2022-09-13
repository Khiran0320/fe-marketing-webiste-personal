import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";

export default function Privacy() {
  return (
    <Layout darkModeFooter={true}>
      <div className="position-relative pt-5 hero-has-alert ">
        <div className="container position-relative zindex-5 pt-5 px-3">
          <Breadcrumb />
          <h1 className="pb-3 pb-lg-4">Privacy Policies</h1>

          <div className="mb-5">
            <ul className="nav flex-column mb-2 mb-lg-0">
              <li className="nav-item">
                <a download href="/assets/documents/Privacy Policy - General.pdf" className="nav-link d-inline-block px-0 pt-1 pb-2">
                  Privacy Policy - General
                </a>
              </li>
              <li className="nav-item">
                <a download href="/assets/documents/Privacy Policy - Website.pdf" className="nav-link d-inline-block px-0 pt-1 pb-2">
                  Privacy Policy - Website
                </a>
              </li>
              <li className="nav-item">
                <a download href="/assets/documents/Privacy Policy - Notices.pdf" className="nav-link d-inline-block px-0 pt-1 pb-2">
                  Privacy Policy - Notices
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </Layout>
  );
}

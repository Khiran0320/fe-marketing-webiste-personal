import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";

export default function Cookies() {
  return (
    <Layout darkModeFooter={true}>
      <div className="position-relative pt-5 hero-has-alert ">
        <div className="container position-relative zindex-5 pt-5 px-3">
          <Breadcrumb />
          <h1 className="pb-3 pb-lg-4">Cookies</h1>

          <div className="mb-5">
            <ul className="nav flex-column mb-2 mb-lg-0">
              <li className="nav-item">
                <a download href="/assets/documents/Cookies - General.pdf" className="nav-link d-inline-block px-0 pt-1 pb-2">
                  Cookies - General
                </a>
              </li>
              <li className="nav-item">
                <a download href="/assets/documents/Cookies - Checklist.pdf" className="nav-link d-inline-block px-0 pt-1 pb-2">
                  Cookies - Checklist
                </a>
              </li>
              <li className="nav-item">
                <a download href="/assets/documents/Cookies - Policy.pdf" className="nav-link d-inline-block px-0 pt-1 pb-2">
                  Cookies - Policy
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </Layout>
  );
}

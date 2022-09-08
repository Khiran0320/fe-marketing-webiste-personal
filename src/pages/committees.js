import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";

export default function Committees() {
  return (
    <Layout darkModeFooter={true}>
      <div className="position-relative pt-5">
        <div className="container position-relative zindex-5 pt-5 px-3">
          <Breadcrumb />
          <section className="mb-lg-5">
            {/* Page title + Layout switcher + Search form */}
            <div className="row align-items-end gy-3 mb-4 pb-lg-3 pb-1">
              <div className="col-lg-4 col-md-4">
                <h1 className="mb-2 mb-md-0">Audit Committee</h1>

                <ul className="mt-5">
                  <li>Brij Chadda</li>
                  <li>Martin Graham</li>
                  <li>Bundeep Singh Rangar</li>
                  
                </ul>
              </div>
            </div>
            <div className="row align-items-end gy-3 mb-4 pb-lg-3 pb-1">
              <div className="col-lg-4 col-md-4">
                <h1 className="mb-2 mb-md-0">Compensation Committee</h1>
                <ul className="mt-5">
                  <li>Brij Chadda</li>
                  <li>Bundeep Singh Rangar</li>
                  
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}

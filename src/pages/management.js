import ContactCTA from "@components/contact-cta";
import Layout from "@components/layout";
import SocialMedia from "@components/social";
import Team from "@components/team";
import Breadcrumb from "../fragments/breadcrumb";

export default function Management() {
  return (
    <Layout darkModeFooter={true} className="position-relative">
      <div className="position-absolute top-0 bottom-0 end-0 vw-100 w-100 bg-position-bottom-center bg-size-cover bg-repeat-0" style={{ filter: "grayscale(1)", backgroundImage: "url(assets/img/Fineqia_Abstract_Widescreen_3.png)" }}>
        <div className="d-lg-none" style={{ height: "960px" }}></div>
        <div className="d-none d-lg-block" style={{ height: "768px" }}></div>
      </div>
      <div className="position-relative pt-5">
        <div className="container position-relative zindex-5 pt-5 px-3">
          <Breadcrumb />
          <div style={{ marginTop: "-50px" }}>
            <Team />
          </div>
          <ContactCTA />
          <SocialMedia />
        </div>
      </div>
    </Layout>
  );
}

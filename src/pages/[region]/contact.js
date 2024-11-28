import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { getRegions } from "@utils/regions";

// contentful
import { fetchContent } from "@lib/contenful";

export default function Contact({ content, socialContent }) {
  const getContent = (type) => [socialContent].find((item) => item.type === type);
  console.log(content)
  return (
    <Layout darkModeFooter={true} socials={getContent("socialMedia")}>
      <div className="position-relative pt-5">
        <div className="container position-relative  pt-5 px-3">
          <Breadcrumb />
          <h1 className="pb-3 pb-lg-4">Contact Us</h1>
          <div className="row pb-5 mb-md-2 mb-lg-4 mb-xl-5">
            <div className="col-xl-5 col-md-6 mb-4 mb-md-0">
              <div className="card card-hover mb-3">
                <div className="card-body d-flex align-items-start">
                  <i className="bx bx-envelope fs-3 bg-secondary text-primary d-inline-block rounded-circle p-3"></i>
                  <div className="ps-4">
                    <h3 className="h4 pb-1 mb-2">Email us</h3>
                    <p className="pb-1 mb-2">Please feel free to drop us a line. We will respond as soon as possible.</p>
                    {content.data &&
                      content.data.items
                        .sort((a, b) => a.fields.sortOrder - b.fields.sortOrder)
                        .map((item, index) => {
                          return (
                            <span key={index}>
                              <a href={`mailto:${item.fields.email}`} className="btn btn-link stretched-link fs-base px-0">
                                Leave a message ({item.fields.contactCountry})<i className="bx bx-right-arrow-alt fs-4 ms-1"></i>
                              </a>{" "}
                              <br />
                            </span>
                          );
                        })}
                  </div>
                </div>
              </div>
              <div className="card card-hover mb-3">
                <div className="card-body d-flex align-items-start">
                  <i className="bx bx-phone-call fs-3 bg-secondary text-primary d-inline-block rounded-circle p-3"></i>
                  <div className="ps-4">
                    <h3 className="h4 pb-1 mb-2">Call any time</h3>
                    <p className="pb-1 mb-2">If you need immediate assistance feel free to call us any time.</p>
                    {content.data &&
                      content.data.items
                        .sort((a, b) => a.fields.sortOrder - b.fields.sortOrder)
                        .map((item, index) => {
                          return (
                            <span key={index}>
                              <a href={`tel:${item.fields.phone}`} className="btn btn-link stretched-link fs-base px-0">
                                {item.fields.phone}
                              </a>
                              <br />
                            </span>
                          );
                        })}
                  </div>
                </div>
              </div>
              <div className="card card-hover">
                <div className="card-body d-flex align-items-start">
                  <i className="bx bx-map fs-3 bg-secondary text-primary d-inline-block rounded-circle p-3"></i>
                  <div className="ps-4">
                    <h3 className="h4 pb-1 mb-2">Our Offices</h3>
                    {content.data &&
                      content.data.items
                        .sort((a, b) => a.fields.sortOrder - b.fields.sortOrder)
                        .map((item, index) => {
                          return (
                            <div key={item.fields.contactCountry} className={`office pb-2 ${index === 0 ? "border-bottom" : "pt-3"}`}>
                              <p className="pb-1 mb-2">
                                <strong>{item.fields.address.content[0].content[0].value}</strong> <br />
                                <br />
                                {item.fields.address.content[1]?.content[0].value} <br />
                                {item.fields.address.content[2]?.content[0]?.value} <br />
                                {item.fields.address.content[3]?.content[0].value} <br />
                                {item.fields.address.content[4]?.content[0]?.value || ""}
                              </p>
                            </div>
                          );
                        })}
                    {/* <div className="office border-bottom pb-2">
                      <p className="pb-1 mb-2">
                        <strong>Fineqia Ltd</strong> <br />
                        <br />
                        Lansdowne House 1st Floor <br />
                        57 Berkeley Square London, England, W1J 6ER
                      </p>

                      ,

,

 ,


                    </div>
                    <div className="office pt-3">
                      <p className="pb-1 mb-2">
                        <strong>Fineqia International Inc.</strong> <br />
                        <br />
                        Suite 760 - 777 Hornby Street <br />
                        Vancouver, BC V6Z 1S4 Canada
                      </p>
                    </div> */}
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-6 offset-xl-1 maps">
              <div className="d-flex flex-column h-50 shadow-sm rounded-3 overflow-hidden">
                <iframe className="d-block h-100" src="https://maps.google.com/maps?q=Fineqia International Inc 777 Hornby St, Vancouver, BC V6Z 1S4, Canada&t=&z=17&ie=UTF8&iwloc=&output=embed" style={{ border: 0, minHeight: "300px" }} allowFullScreen="" loading="lazy"></iframe>
              </div>
              {/* <div className="d-flex flex-column h-50 shadow-sm rounded-3 overflow-hidden">
                <iframe className="d-block h-100" src="https://maps.google.com/maps?q=Lansdowne%20House%201st%20floor%2057%20Berkeley%20Square%20Mayfair,%20London%20United%20Kingdom%20W1J%206ER&t=&z=17&ie=UTF8&iwloc=&output=embed" style={{ border: 0, minHeight: "300px" }} allowFullScreen="" loading="lazy"></iframe>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export const getStaticProps = async () => {
  const response = await fetchContent({
    components: ["contact", "socialMedia"],
  });

  const getContent = (type) => response.find((item) => item.type === type);
  const content = getContent("contact");
  const socialContent = getContent("socialMedia");

  return {
    props: { content, socialContent },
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

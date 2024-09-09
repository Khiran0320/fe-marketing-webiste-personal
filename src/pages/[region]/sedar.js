import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { getRegions } from "@utils/regions";

// contentful
import { fetchContent } from "@lib/contenful";

export default function Press({ frame, content }) {
  const getContent = (type) => [content].find((item) => item.type === type);

  return (
    <Layout darkModeFooter={true} socials={getContent("socialMedia")}>
      <div className="position-relative pt-5  header-logo-zindex">
        <div className="position-absolute top-0 bottom-0 start-0 w-100 bg-position-bottom-center bg-size-cover bg-repeat-0" style={{ opacity: "0.2", filter: "grayscale(1)", backgroundImage: "url(assets/img/Fineqia_Abstract_Widescreen_33.png)" }}>
          <div className="d-lg-none" style={{ height: "960px" }}></div>
          <div className="d-none d-lg-block" style={{ height: "768px" }}></div>
        </div>
        <div className="container position-relative  pt-5 px-3">
          <Breadcrumb />

          <div className="row align-items-end gy-3 mb-4 pb-lg-3 pb-1">
            <div className="col-lg-4 col-md-4">
              <h1 className="mb-2 mb-md-0">SEDAR Filings</h1>
            </div>
          </div>

          <section className="container mb-5 pt-4 pb-2 py-mg-4">
            <div className="row gy-4">
              <div className="myIframe">
                <iframe src={frame} />
              </div>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}

export const getStaticProps = async () => {
  const content = await fetchContent({
    components: ["urls", "socialMedia"],
  });

  const getContent = (type) => content.find((item) => item.type === type);
  const urls = getContent("urls");
  const socialContent = getContent("socialMedia");
  const frame = urls.data.items[0].fields.sedar;

  return {
    props: { frame, content: socialContent },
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

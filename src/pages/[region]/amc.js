import { getRegions } from "@utils/regions";
import { fetchContent } from "@lib/contenful";
import DropdownAMC from "@components/DropdownAMC";
import Breadcrumb from "@fragments/breadcrumb";
import Layout from "@components/layout";

const AMC = ({ content }) => {
  const getContent = (type) => content.find((item) => item.type === type);
  const response = getContent("productBenefits");
     
  return (
    <Layout darkModeFooter={true} socials={getContent("socialMedia")}>
      <div className="position-relative pt-5  ">
        <div className="position-absolute top-0 bottom-0 start-0 w-100 bg-position-bottom-center bg-size-cover bg-repeat-0" style={{ opacity: "0.2", filter: "grayscale(1)", backgroundImage: "url(assets/img/Fineqia_Abstract_Widescreen_33.png)" }}>
          <div className="d-lg-none" style={{ height: "960px" }}></div>
          <div className="d-none d-lg-block" style={{ height: "768px" }}></div>
        </div>
        <div className="container position-relative  pt-5 px-3">
          <Breadcrumb />
          <div className="row align-items-end gy-3 mb-4 pb-lg-3 pb-1">
            <h1 className="mb-2 mb-md-0 title w-full">Actively Managed Certificate (AMC)</h1>
          </div>

          <section className="mb-lg-5">
            <DropdownAMC PieData={ response.data.items[0].fields}/>
          </section>
        </div>
      </div>
    </Layout>
  );
}

export default AMC
export const getStaticProps = async ({ params, query }) => {
  const content = await fetchContent({
    components: ["productBenefits", "socialMedia"],
  });

  return {
    props: { content },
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

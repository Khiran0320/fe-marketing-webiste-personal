import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { getRegions } from "@utils/regions";

// contentful
import { fetchContent } from "@lib/contenful";

export default function Committees({ content, socialContent }) {
  return (
    <Layout darkModeFooter={true} socials={socialContent}>
      <div className="position-relative pt-5  ">
        <div className="container position-relative  pt-5 px-3">
          <Breadcrumb />
          <section className="mb-lg-5">
            {content.data &&
              content.data.items
                .sort((a, b) => a.fields.sortOrder - b.fields.sortOrder)
                .map((item, index) => {
                  return (
                    <div key={index} className="row align-items-end gy-3 mb-4 pb-lg-3 pb-1">
                      <div className="col-lg-4 col-md-4">
                        <h1 className="mb-2 mb-md-0">{item.fields.committeeType} Committee</h1>

                        <ul className="mt-5">
                          {item.fields.members?.map((member, index) => {
                            return <li key={index}>{member}</li>;
                          })}
                        </ul>
                      </div>
                    </div>
                  );
                })}
          </section>
        </div>
      </div>
    </Layout>
  );
}

export const getStaticProps = async () => {
  const response = await fetchContent({
    components: ["committees", "socialMedia"],
  });

  const getContent = (type) => response.find((item) => item.type === type);
  const content = getContent("committees");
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

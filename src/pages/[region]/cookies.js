import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { getRegions } from "@utils/regions";
const md = require("markdown-it")({
  html: true,
});
// contentful
import { fetchContent } from "@lib/contenful";

export default function Cookies({ content }) {
  return (
    <Layout darkModeFooter={true}>
      <div className="position-relative pt-5  ">
        <div className="container position-relative  pt-5 px-3">
          <Breadcrumb />
          <h1 className="pb-3 pb-lg-4">Cookies</h1>

          <div className="mb-5">
            <div className="prose prose-slate" dangerouslySetInnerHTML={{ __html: md.render(content.data.items[0].fields.cookiesDescription || "") }}></div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export const getStaticProps = async () => {
  const response = await fetchContent({
    components: ["websiteCookies"],
  });

  const getContent = (type) => response.find((item) => item.type === type);
  const content = getContent("websiteCookies");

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

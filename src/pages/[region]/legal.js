import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { getRegions } from "@utils/regions";
import { useEffect, useState } from "react";
/* eslint-disable @next/next/no-css-tags */
const md = require("markdown-it")({
  html: true,
});

export default function Legal() {
  const [copy, setCopy] = useState("");
  useEffect(() => {
    const data = localStorage.getItem("consent-legal");
    setCopy(data);
  }, []);
  return (
    <Layout darkModeFooter={true} className="position-relative">
      <div className="position-relative pt-5">
        <div className="container position-relative  pt-5 px-3">
          <Breadcrumb />
          <div className="prose prose-slate pb-5" style={{ marginBottom: "-20px" }} dangerouslySetInnerHTML={{ __html: md.render(copy || "") }}></div>
        </div>
      </div>
    </Layout>
  );
}

export const getStaticProps = async () => {
  return {
    props: {},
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

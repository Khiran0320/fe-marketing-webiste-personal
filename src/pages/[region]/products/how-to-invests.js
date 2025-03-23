import FineqiaInvestmentGuide from "@components/FineqiaInvestmentGuide";
import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { fetchContent } from "@lib/contenful";
import { getRegions } from "@utils/regions";
import Head from "next/head";
const md = require("markdown-it")({
    html: true,
});


import { useCallback } from "react";
import Particles from "react-particles";
import { loadSlim } from "tsparticles-slim";

export default function HowToInvest({ content }) {
    const getContent = (type) => content.find((item) => item.type === type);
    const response = getContent("productsHowToInvest");
    const pageContent = response.data.items.map((item) => item.fields).sort((a, b) => a.sortOrder - b.sortOrder);
    const stepGuideData = pageContent.find(item => item.heading === "step guide data");


    return (
        <>

            <Layout darkModeFooter={true} className="position-relative bg-#F1F0F0">
                <FineqiaInvestmentGuide  images={stepGuideData.brokerImages} stepGuideData={stepGuideData}/>
            </Layout>
        </>
    );
}

export const getStaticProps = async () => {
    const content = await fetchContent({
        components: ["productsHowToInvest"],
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

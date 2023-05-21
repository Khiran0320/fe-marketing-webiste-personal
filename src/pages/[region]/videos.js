/* eslint-disable @next/next/no-img-element */
import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { fetchContent } from "@lib/contenful";
import { getRegions } from "@utils/regions";

export default function Videos({ content }) {
  const getContent = (type) => content.find((item) => item.type === type);
  const response = getContent("videos");

  return (
    <Layout darkModeFooter={true}>
      <div className="position-relative pt-5  ">
        <div className="position-absolute top-0 bottom-0 start-0 w-100 bg-position-bottom-center bg-size-cover bg-repeat-0" style={{ opacity: "0.2", filter: "grayscale(1)", backgroundImage: "url(assets/img/Fineqia_Abstract_Widescreen_33.png)" }}>
          <div className="d-lg-none" style={{ height: "960px" }}></div>
          <div className="d-none d-lg-block" style={{ height: "768px" }}></div>
        </div>
        <div className="container position-relative  pt-5 px-3">
          <Breadcrumb />

          <div className="row align-items-end gy-3 mb-4 pb-lg-3 pb-1">
            <div className="col-lg-4 col-md-4">
              <h1 className="mb-2 mb-md-0">Videos</h1>
            </div>
          </div>

          <section className="mb-lg-5">
            <div className="grid-container">
              {response.data.items.length > 0
                ? response.data.items.map((videoItem, index) => {
                    return (
                      <div className="grid-item" key={index}>
                        <img src={videoItem.fields.videoHomePicture.fields.file.url} alt="" />
                        <div className="grid-item-content">
                          <span>{videoItem.fields.videoTitle}</span>
                        </div>
                      </div>
                    );
                  })
                : "No assets of type video found."}
              <div className="grid-item">
                <img src="http://images.ctfassets.net/f7s89bi4a9se/6UjWBHTfk0lOevVVBrwRO/a901304de4ad3d84f0fa88b5b9f5bb21/video_player_placeholder.gif" alt="" />
                <div className="grid-item-content">
                  <span>Title</span>
                </div>
              </div>
              <div className="grid-item">
                <img src="http://images.ctfassets.net/f7s89bi4a9se/6UjWBHTfk0lOevVVBrwRO/a901304de4ad3d84f0fa88b5b9f5bb21/video_player_placeholder.gif" alt="" />
                <div className="grid-item-content">
                  <span>Title</span>
                </div>
              </div>
              <div className="grid-item">
                <img src="http://images.ctfassets.net/f7s89bi4a9se/6UjWBHTfk0lOevVVBrwRO/a901304de4ad3d84f0fa88b5b9f5bb21/video_player_placeholder.gif" alt="" />
                <div className="grid-item-content">
                  <span>Title</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}

export const getStaticProps = async ({ params, query }) => {
  const content = await fetchContent({
    components: ["videos"],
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

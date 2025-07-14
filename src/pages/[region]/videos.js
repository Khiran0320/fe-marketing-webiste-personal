/* eslint-disable @next/next/no-img-element */
import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { fetchContent } from "@lib/contenful";
import { getRegions } from "@utils/regions";
import { useState } from "react";

export default function Videos({ content }) {
  const getContent = (type) => content.find((item) => item.type === type);
  const response = getContent("videos");
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [hoverIndex, setHoverIndex] = useState(null);
  
  // Helper function to determine video iframe source
  const getVideoEmbedSrc = (videoItem, autoplay = false) => {
    const videoLink = videoItem?.fields.videoLink;
    
    // Handle YouTube videos
    if (videoLink?.includes("youtube")) {
      const youtubeId = videoLink.match(/([a-z0-9_-]{11})/gim)?.[0];
      return youtubeId ?
        `https://www.youtube.com/embed/${youtubeId}?controls=${autoplay ? '0' : '1'}&autoplay=${autoplay ? '1' : '0'}&mute=${autoplay ? '1' : '0'}` :
        null;
    }
    // Handle JW Player videos
    else if (videoLink?.includes("jwplayer.com") || videoLink?.includes("cdn.jwplayer.com")) {
      // Extract the media ID from JW Player URL
      const mediaId = videoLink.split("/").pop();
      return `https://cdn.jwplayer.com/players/${mediaId}-botr0cXJ.html`;
    }
    // Handle Stockhouse videos
    else if (videoLink?.includes("stockhouse.com")) {
      const mediaId = videoLink.split("/").pop();
      return `https://assets.stockhouse.com/social/playerv1/tpptwitter.html?mediaid=${mediaId}`;
    }
    // Direct mp4 file from videoFile
    else if (videoItem?.fields.videoFile?.fields?.file?.url) {
      return `https:${videoItem.fields.videoFile.fields.file.url}`;
    }

    return null;
  };
  
  // Function to get video source for modal
  const getModalVideoSrc = (videoLink, videoFile) => {
    if (videoLink?.includes("youtube.com")) {
      const youtubeId = videoLink.match(/([a-z0-9_-]{11})/gim)?.[0];
      return `https://www.youtube.com/embed/${youtubeId}?controls=1`;
    } else if (videoLink?.includes("jwplayer.com") || videoLink?.includes("cdn.jwplayer.com")) {
      // Extract the media ID from JW Player URL
      const mediaId = videoLink.split("/").pop();
      return `https://cdn.jwplayer.com/players/${mediaId}-botr0cXJ.html`;
    } else if (videoLink?.includes("stockhouse.com")) {
      const mediaId = videoLink.split("/").pop();
      return `https://assets.stockhouse.com/social/playerv1/tpptwitter.html?mediaid=${mediaId}`;
    } else if (videoFile?.fields?.file?.url) {
      return `https:${videoFile.fields.file.url}`;
    }
    return null;
  };

  return (
    <Layout darkModeFooter={true} socials={getContent("socialMedia")}>
      <div className="position-relative pt-5">
        <div className="position-absolute top-0 bottom-0 start-0 w-100 bg-position-bottom-center bg-size-cover bg-repeat-0" style={{ opacity: "0.2", filter: "grayscale(1)", backgroundImage: "url(/assets/img/Fineqia_Abstract_Widescreen_33.png)" }}>
          <div className="d-lg-none" style={{ height: "960px" }}></div>
          <div className="d-none d-lg-block" style={{ height: "768px" }}></div>
        </div>
        <div className="container position-relative pt-5 px-3">
          <Breadcrumb />

          <div className="row align-items-end gy-3 mb-4 pb-lg-3 pb-1">
            <div className="col-lg-4 col-md-4">
              <h1 className="mb-2 mb-md-0">Videos</h1>
            </div>
          </div>

          <section className="pb-lg-5">
            <div className="grid-container">
              {response?.data.items.length > 0
                ? response?.data.items
                  .sort((a, b) => new Date(b.fields.videoDateTime || '2000-01-01').getTime() - new Date(a.fields.videoDateTime || '2000-01-01').getTime())
                  .map((videoItem, index) => {
                    const videoSrc = getVideoEmbedSrc(videoItem, hoverIndex === index);
                    const thumbnailSrc = videoItem.fields.videoHomePicture?.fields?.file?.url;

                    return (
                      <div
                        key={index}
                        data-bs-toggle="modal"
                        data-bs-target="#modalId"
                        style={{ cursor: "pointer" }}
                        onClick={() => {
                          const modalSrc = getModalVideoSrc(
                            videoItem?.fields.videoLink,
                            videoItem?.fields.videoFile
                          );
                          setSelectedVideo(modalSrc);
                        }}
                        onMouseEnter={() => setHoverIndex(index)}
                        onMouseLeave={() => setHoverIndex(null)}
                      >
                        <div className="grid-item">
                          <div className="grid-item-inner">
                            {hoverIndex === index && videoSrc ? (
                              videoSrc.includes('youtube.com') || videoSrc.includes('stockhouse.com') || videoSrc.includes('jwplayer.com') ? (
                                <iframe
                                  src={videoSrc}
                                  width={200}
                                  height={124}
                                  allowFullScreen
                                  title={videoItem.fields.videoTitle || "Video"}
                                ></iframe>
                              ) : (
                                <video
                                  src={videoSrc}
                                  width={200}
                                  height={124}
                                  autoPlay
                                  muted
                                  title={videoItem.fields.videoTitle || "Video"}
                                />
                              )
                            ) : (
                              thumbnailSrc && <img
                                src={`https:${thumbnailSrc}`}
                                alt={videoItem.fields.videoTitle || "Video thumbnail"}
                                width={200}
                                height={113}
                                style={{ objectFit: "cover" }}
                              />
                            )}
                          </div>
                          <div className="grid-item-content">
                            <p>{videoItem.fields.videoDescription || videoItem.fields.videoTitle}</p>
                            <p>
                              <small>
                                <img
                                  className="images-bg"
                                  src="https://cdn-icons-png.flaticon.com/512/900/900782.png"
                                  style={{ marginRight: "5px", marginTop: "-0.8px" }}
                                  width={12}
                                  height={12}
                                  alt=""
                                />
                                {videoItem.fields.videoSource || "Source"}
                              </small>
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })
                : "No assets of type video found."}
            </div>
          </section>
        </div>
      </div>
      <div className="modal fade" id="modalId" tabIndex="-1" role="dialog">
        <div className="modal-dialog modal-video-dialog modal-dialog-centered" role="document">
          <div className="modal-content">
            {selectedVideo && (
              <div className="video-modal-container">
                {selectedVideo.includes("youtube.com") ? (
                  <iframe
                    src={selectedVideo}
                    className="video"
                    allowFullScreen
                    title="YouTube video"
                  ></iframe>
                ) : selectedVideo.includes("jwplayer.com") ? (
                  <iframe
                    src={selectedVideo}
                    className="video"
                    allowFullScreen
                    title="JW Player video"
                  ></iframe>
                ) : selectedVideo.includes("stockhouse.com") ? (
                  <iframe
                    src={selectedVideo}
                    className="video"
                    allow="encrypted-media;"
                    title="Stockhouse video"
                  ></iframe>
                ) : (
                  // Handle direct video files
                  <video
                    src={selectedVideo}
                    className="video"
                    controls
                    autoPlay
                  ></video>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export const getStaticProps = async ({ params, query }) => {
  const content = await fetchContent({
    components: ["videos", "socialMedia"],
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
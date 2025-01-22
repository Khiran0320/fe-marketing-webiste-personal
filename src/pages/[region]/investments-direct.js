/* eslint-disable @next/next/no-img-element */
import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { fetchContent } from "@lib/contenful";
import { getRegions } from "@utils/regions";
import { useEffect, useState } from "react";

export default function InvestmentsDirect({ content }) {
  const newItems = [
    {
      companyLogo: {
        fields: {
          file: {
            url: "/assets/direct/valuex.png",
          },
        },
      },
      description: {
        content: [
          {
            content: [
              {
                value: "The aim of Valuex AG  is to enable new users to access the value potential of the technology and blockchain world, to provide sustainable support for start-up projects in the development phase and to further develop existing blockchain business models. The Liechtenstein-based company evaluates crypto and blockchain projects using a business-based rating scheme. Valuex supports promising projects on their growth path and with their strategic orientation and positioning. In the first two years of its existence, Valuex AG was able to secure financing for their portfolio companies  totalling over US$30 million. In addition, Valuex operates the matchmaking and investment platform MatchToGrow (https://matchtogrow.com/). The company is led by strategy and blockchain experts Paul Kruegel (CEO) and Oliver Schmitt (CCO).",
              },
            ],
          },
        ],
      },

    },
    {
      companyLogo: {
        fields: {
          file: {
            url: "/assets/direct/ww.png",
          },
        },
      },
      description: {
        content: [
          {
            content: [
              {
                value: "Based in Switzerland and led by CEO Jens Herbst, WeSendit redefines file transfer with its cutting-edge approach. As the world's pioneer in anonymous data transfer and decentralised storage solutions, WeSendit has been safeguarding digital exchanges since 2014. With a user base of 3.5 million (April 2022), its secure platform ensures seamless, user-friendly experiences.",
              },
            ],
          },
        ],
      },

    },
    {
      companyLogo: {
        fields: {
          file: {
            url: "/assets/direct/unigrid.png",
          },
        },
      },
      description: {
        content: [
          {
            content: [
              {
                value: "Unigrid is a cutting-edge technology company that offers an unparalleled and decentralized cloud service. Their load-balanced network is fortified with advanced security features, such as sharding, data stripping, and parity blocks, ensuring uninterrupted service and protecting against data loss. Communication is anonymous and impervious to eavesdropping, providing an extra layer of security. Unigrid’s unique revenue model offers businesses a fair opportunity to compete by hosting a gridnode, which provides bandwidth, computer cycles, and storage space to bolster the network’s capabilities. This approach ensures that all businesses can contribute resources to the network and share in the benefits of its advanced technology.",
              },
            ],
          },
        ],
      },

    },
    {
      companyLogo: {
        fields: {
          file: {
            url: "/assets/direct/ratic.png",
          },
        },
      },
      description: {
        content: [
          {
            content: [
              {
                value: "Developing a blockchain-powered mobile gaming super-app ",
              },
            ],
          },
        ],
      },

    },
    {
      companyLogo: {
        fields: {
          file: {
            url: "/assets/direct/hauntedspace.png",
          },
        },
      },
      description: {
        content: [
          {
            content: [
              {
                value: "Haunted Space is a profound adventure that allows you to explore, play, and find your way through star-choked skies in this immersive exploration of Time, Space, and Human Civilization's depths collecting items and improving your experience. The Haunted Space Project is the brainchild of a distinguished AAA game development and production enterprise. CEO Giorgio Xhaxho leads this visionary endeavor, channelling years of industry presence into crafting captivating, innovative gaming experiences that resonate with players' imaginations. ",
              },
            ],
          },
        ],
      },

    },
    {
      companyLogo: {
        fields: {
          file: {
            url: "/assets/direct/enfenio.png",
          },
        },
      },
      description: {
        content: [
          {
            content: [
              {
                value: "Enfineo , established in 2021 and headquartered in the UK, is a dynamic application facilitating seamless money exchange, secure fund management, and payments in traditional fiat and cryptocurrencies. Conceived by a team of IT veterans, encompassing seasoned business owners, cryptocurrency investors, and traders, this innovative project boasts specialities spanning neobanking, crypto exchange, Bitcoin, Ethereum, mobile payments, cashback rewards, loyalty cards, and the transformative power of blockchain technology. Enfineo emerges at the forefront of modern financial solutions, blending expertise and technology to reshape transactions in an ever-evolving landscape.",
              },
            ],
          },
        ],
      },

    },
    {
      companyLogo: {
        fields: {
          file: {
            url: "/assets/direct/ono.jpeg",
          },
        },
      },
      description: {
        content: [
          {
            content: [
              {
                value: "Onocoy enables mass adoption of high precision positioning using blockchain technology. It aims at becoming the world’s leading decentralized and truly independent high quality RTK correction service paving the way for ultra-accurate positioning at low cost. The market problem of availability of affordable reference station data for OEMs is solved through a dense network of reference receivers. Applications of high precision GNSS (Global Navigation Satellite System) especially lie in the automation and autonomy field ",
              },
            ],
          },
        ],
      },

    },
    {
      companyLogo: {
        fields: {
          file: {
            url: "/assets/direct/readygames.jpeg",
          },
        },
      },
      description: {
        content: [
          {
            content: [
              {
                value: "Ready.gg  is enabling the biggest gaming ecosystem in Web3, building Web3 games for everyone. The gateway of onboarding the next billion of web2 players, enabling migration into Web3 in under 30 days. Seamless cross-chain player wallet & profile, Indie dev portal allows DIY web3 game development. Built with a player focused approach. ",
              },
            ],
          },
        ],
      },

    },
  ];;

  const mode = window.localStorage.getItem('mode');
  const [items, setItems] = useState(null);
  const [slogan, setSlogan] = useState(null);
  const [previewIndex, setPreviewIndex] = useState(null);
  const [images, setImages] = useState(<img src="/assets/img/fineqia_blue.png" width={450} height={450} />);
  const [preview, setPreview] = useState(null);
  const [hoverIndex, setHoverIndex] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState("");

  const getContent = (type) => content.find((item) => item.type === type);

  const showPreview = (item, index) => {
    setPreviewIndex(index);
    setPreview(item.description.content[0].content[0].value);
  };

  const openModal = (content) => {
    setModalContent(content);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalContent("");
  };

  useEffect(() => {
    const response = getContent("homePortfolio");
    const pageResponse = getContent("cookies");
    const pageSlogan = pageResponse.data.items.find((i) => i.fields.id === "Portfolio").fields.content;
    const data = response.data.items
      .map((i) => i.fields)
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .filter((i) => i.type !== "indirect");
    const modifiedNewItems = data.filter((item, index) => index !== 5 && index !== 6);
    setItems([...modifiedNewItems, ...newItems]);
    setSlogan(pageSlogan);
  }, [content]);

  const handleMouseEnter = (item, index) => {
    setHoverIndex(index);
    setPreview(item.description.content[0].content[0].value);
    setImages(null);
  };

  const handleMouseLeave = () => {
    setHoverIndex(null);
    setImages(<img src="/assets/img/fineqia_blue.png" />);
  };

  return (
    <Layout darkModeFooter={true} socials={getContent("socialMedia")}>
      <div className="relative pt-4">
        <div
          className="absolute top-0 bottom-0 left-0 w-full bg-bottom bg-cover bg-no-repeat"
          style={{ opacity: "0.2", filter: "grayscale(1)", backgroundImage: "url(assets/img/Fineqia_Abstract_Widescreen_33.png)" }}
        ></div>
        <div className="container relative pt-10 px-3">
          <Breadcrumb />
          <div className="pb-5 mb-2 mb-lg-4 mb-xl-5 invest_container">
            <div className="invest_section">
              <div className="pb-2 pb-lg-3 invest_container logos_Container">
                <div className="text_direct">Direct Investments</div>
                {items &&
                  items.map((item, index) => (
                    <div
                      key={index}
                      className="text-center imagesDiv"
                      onMouseEnter={() => handleMouseEnter(item, index)}
                      onMouseLeave={handleMouseLeave}
                    >
                      <img
                        src={`${item.companyLogo.fields.file.url}`}
                        className="rounded-3 images"
                        alt="Image"
                      />
                      <button
                        className="displaymodelbutton mt-2  hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                        onClick={() => openModal(item.description.content[0].content[0].value)}
                      >
                        Read More
                      </button>
                      {previewIndex === index && (
                        <div
                          className="preview"
                          style={{
                            background: "#f99172",
                            color: "white",
                            borderRadius: "1.25rem",
                            minWidth: "100px",
                            padding: "10px",
                            position: "absolute",
                            textAlign: "left",
                            zIndex: "100",
                          }}
                        >
                          <span
                            onClick={() => setPreviewIndex(null)}
                            style={{
                              fontSize: "1.5rem",
                              cursor: "pointer",
                              textAlign: "right",
                              display: "block",
                              marginRight: "0px",
                            }}
                          >
                            &#215;
                          </span>
                          <p style={{ fontSize: "0.8rem" }}>{preview}</p>
                        </div>
                      )}
                    </div>
                  ))}
              </div>
              <div className="horblack"></div>
              <div>
                <div className="logo_image_hover">
                  {images === null ? "" : <img src="/assets/img/fineqia_blue.png" width={500} height={500} />}
                </div>
                {items &&
                  items.map((item, index) => (
                    <>
                      {hoverIndex === index && (
                        <div
                          className="preview_side"
                          style={{
                            color: mode === "dark" ? "white" : "black",
                            borderRadius: "1.25rem",
                            minWidth: "300px",
                            padding: "10px",
                            position: "absolute",
                            textAlign: "left",
                            zIndex: "100",
                            height: "50vh",
                          }}
                        >
                          <p style={{ fontSize: "1rem", width: "540px" }}>{preview}</p>
                        </div>
                      )}
                    </>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      {modalContent &&
        <div open={isModalOpen} onClose={closeModal} className="displaymodel  z-10 inset-0 overflow-y-auto">
          <div className="flex items-center justify-center  min-h-screen px-2 text-center">
            <div className="fixed inset-0 bg-black opacity-30" />
            <div className="inline-block  rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 align-middle sm:max-w-lg sm:w-full">
              <div className=" bg-black rounded " style={{ padding: "25px" }}>
                <div className="flex justify-between ">
                  <button
                    style={{ border: 'none', borderRadius: '50%' }}
                    className=" mb-3 button_readmore"
                    onClick={closeModal}
                  >
                    <span className="sr-only">X</span>
                  </button>
                </div>
                <div >
                  <p className="text-lg leading-6 container_para font-medium text-gray-900">{modalContent}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    </Layout>
  );
}

export const getStaticProps = async () => {
  const content = await fetchContent({
    components: ["homePortfolio", "cookies", "socialMedia"],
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

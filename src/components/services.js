import Link from "next/link";

// Define the newItems array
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
    companyName: "Valuex AG",
    sortOrder: 1,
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
    companyName: "WeSendit",
    sortOrder: 2,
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
    companyName: "Unigrid",
    sortOrder: 3,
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
              value: "Developing a blockchain-powered mobile gaming super-app.",
            },
          ],
        },
      ],
    },
    companyName: "Ratic",
    sortOrder: 4,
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
              value: "Haunted Space is a profound adventure that allows you to explore, play, and find your way through star-choked skies in this immersive exploration of Time, Space, and Human Civilization's depths collecting items and improving your experience. The Haunted Space Project is the brainchild of a distinguished AAA game development and production enterprise. CEO Giorgio Xhaxho leads this visionary endeavor, channelling years of industry presence into crafting captivating, innovative gaming experiences that resonate with players' imaginations.",
            },
          ],
        },
      ],
    },
    companyName: "Haunted Space",
    sortOrder: 5,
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
              value: "Enfineo, established in 2021 and headquartered in the UK, is a dynamic application facilitating seamless money exchange, secure fund management, and payments in traditional fiat and cryptocurrencies. Conceived by a team of IT veterans, encompassing seasoned business owners, cryptocurrency investors, and traders, this innovative project boasts specialities spanning neobanking, crypto exchange, Bitcoin, Ethereum, mobile payments, cashback rewards, loyalty cards, and the transformative power of blockchain technology. Enfineo emerges at the forefront of modern financial solutions, blending expertise and technology to reshape transactions in an ever-evolving landscape.",
            },
          ],
        },
      ],
    },
    companyName: "Enfineo",
    sortOrder: 6,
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
              value: "Onocoy enables mass adoption of high precision positioning using blockchain technology. It aims at becoming the world’s leading decentralized and truly independent high quality RTK correction service paving the way for ultra-accurate positioning at low cost. The market problem of availability of affordable reference station data for OEMs is solved through a dense network of reference receivers. Applications of high precision GNSS (Global Navigation Satellite System) especially lie in the automation and autonomy field.",
            },
          ],
        },
      ],
    },
    companyName: "Onocoy",
    sortOrder: 7,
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
              value: "Ready.gg is enabling the biggest gaming ecosystem in Web3, building Web3 games for everyone. The gateway of onboarding the next billion of web2 players, enabling migration into Web3 in under 30 days. Seamless cross-chain player wallet & profile, Indie dev portal allows DIY web3 game development. Built with a player focused approach.",
            },
          ],
        },
      ],
    },
    companyName: "Ready.gg",
    sortOrder: 8,
  },
];


export default function Services({ content }) {
  let items = content ? content.data.items : [];
  items = items
    .sort((a, b) => a.fields.sortOrder - b.fields.sortOrder)
    .map((item) => item.fields)
    .filter((i) => i.type !== "indirect");

  // Merge the items with newItems
  items = [...items, ...newItems];

  // Filter out specific items by index
  const modifiedItems = items.filter((item, index) => index !== 5 && index !== 6);

  return (
    <section className="container mb-5 pb-2 pb-md-4 pb-lg-5">
      <div className="card border-0 bg-secondary p-md-5 px-sm-2 pt-4 pb-3">
        <div className="card-body">
          <h2 className="h1 mb-4 text-center">Our Portfolio</h2>

          <div className="accordion" id="accordion-services">
            {modifiedItems &&
              modifiedItems.map((item, index) => (
                <div key={index} className="accordion-item border-0 rounded-3 shadow-sm mb-3">
                  <h3 className="accordion-header" id={`heading-${index}`}>
                    <button
                      className="accordion-button fs-xl shadow-none rounded-3"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target={`#collapse-${index}`}
                      aria-expanded="true"
                      aria-controls={`collapse-${index}`}
                    >
                      {item.companyName}
                    </button>
                  </h3>
                  <div
                    className={`accordion-collapse collapse ${index === 0 ? "show" : "hide"}`}
                    id={`collapse-${index}`}
                    aria-labelledby={`heading-${index}`}
                    data-bs-parent="#accordion-services"
                  >
                    <div className="accordion-body pt-0">
                      <div className="d-flex flex-md-row flex-column align-items-md-center">
                        <img
                          src={item.companyLogo.fields.file.url}
                          width="200"
                          height="200"
                          alt={`${item.companyName} Logo`}
                          className="me-md-4 mb-md-0 mb-3 imagesOfServices"
                        
                        />

                        <div className="ps-md-3">
                          <p className="mb-0">{item.description.content[0].content[0].value}</p>
                        </div>
                      </div>
                      <div className="d-flex flex-md-row align-items-md-end justify-content-md-end w-100">
                        {item.linkUrl ? (
                          <Link
                            href={item.linkUrl}
                            passHref
                            target="_blank"
                            className="btn btn-sx flex-shrink-0 me-md-4 mb-md-3 mt-md-3 mb-sm-4 mb-5 p-0"
                            style={{ color: "purple" }}
                          >
                            Find out more
                          </Link>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}

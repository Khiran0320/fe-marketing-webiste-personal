import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { fetchContent } from "@lib/contenful";
import { regionAtom } from "@utils/atom";
import { getRegions } from "@utils/regions";
import { useAtom } from "jotai";

export default function Faq({ content, socialContent }) {
  const [region, setRegion] = useAtom(regionAtom);
  const getContent = (type) => [socialContent].find((item) => item.type === type);

  const faqContentStaticFallback = {
    ETP: [
      {
        category: "ETP",
        question: "What is ETN?",
        answer: "Exchange-traded notes (ETNs) are types of unsecured debt securities that track an underlying index of securities or a cryptocurrency and trade on a major exchange like a stock. ETNs are similar to bonds but do not have interest payments. Instead, the prices of ETNs fluctuate like stocks.",
        sortOrder: 0,
        region: ["Liechtenstein", "Sweden", "Spain", "Slovenia", "Slovakia", "Portugal", "Poland", "Norway", "Netherlands", "Malta", "Luxembourg", "Italy", "Ireland", "Greece", "Germany", "France", "Finland", "Estland", "Denmark", "Cyprus", "Belgium", "Austria", "Liechtenstein"],
      },
      {
        category: "ETP",
        question: "What is Yield Farming?",
        answer: "Yield farming is the practice of staking or lending crypto assets in order to generate high returns or rewards in the form of additional cryptocurrency. Protocols incentivise liquidity providers to stake or lock up their crypto assets in a smart contract-based liquidity pool. These incentives can be a percentage of transaction fees, interest from lenders or a governance token. These returns are expressed as an annual percentage yield (APY)\n\n",
        sortOrder: 0,
        region: ["Liechtenstein", "Sweden", "Spain", "Slovenia", "Slovakia", "Portugal", "Poland", "Norway", "Netherlands", "Malta", "Luxembourg", "Italy", "Ireland", "Greece", "Germany", "France", "Finland", "Estland", "Denmark", "Cyprus", "Belgium", "Austria", "Liechtenstein"],
      },
    ],
    General: [
      {
        category: "General",
        question: "Can I buy ETPs directly?",
        answer: "No, you have the option to purchase our products through your existing custody account with your bank or broker.\n\n",
        sortOrder: 0,
        region: ["Liechtenstein", "Sweden", "Spain", "Slovenia", "Slovakia", "Portugal", "Poland", "Norway", "Netherlands", "Malta", "Luxembourg", "Italy", "Ireland", "Greece", "Germany", "France", "Finland", "Estland", "Denmark", "Cyprus", "Belgium", "Austria", "Liechtenstein"],
      },
      {
        category: "General",
        question: " What is an ETP?",
        answer: "Exchange-traded products (ETPs) in Europe are divided into the following three categories: ETFs (Exchange Traded Funds), ETCs (Exchange Traded Commodities), and ETNs (Exchange Traded Notes). They are types of securities that track the value of their underlying assets including their underlying securities, commodities, or collateral in the case of a note and are benchmarked by an index. ETPs are listed on stock exchanges, and trade like stocks, meaning their prices can fluctuate from day-to-day and intraday. However, the exchange quoted prices of ETPs reflect the value of the underlying investments that they track and are designed to replicate the return of an underlying asset or benchmark.",
        sortOrder: 1,
        region: ["United Kingdom", "United States", "Canada", "Sweden", "Spain", "Slovenia", "Slovakia", "Portugal", "Poland", "Norway", "Netherlands", "Malta", "Luxembourg", "Italy", "Ireland", "Greece", "Germany", "France", "Finland", "Estland", "Denmark", "Cyprus", "Belgium", "Austria", "Other Country", "Liechtenstein"],
      },
      {
        category: "General",
        question: "How can I purchase products?",
        answer: "You can buy/sell our ETPs as usual via your existing custody account at your bank or broker.",
        sortOrder: 1,
        region: ["Liechtenstein", "United Kingdom", "Sweden", "Spain", "Slovenia", "Slovakia", "Portugal", "Poland", "Norway", "Netherlands", "Malta", "Luxembourg", "Italy", "Ireland", "Greece", "Germany", "France", "Finland", "Estland", "Denmark", "Cyprus", "Belgium", "Austria", "Liechtenstein"],
      },
      {
        category: "General",
        question: "What is the difference between ETPs and ETFs?",
        answer: "An ETF is a specific type of ETP. ETFs hold a portfolio of securities and aim to replicate the performance of an index. ETPs include other products like ETNs and ETCs, which may have different underlying assets and structures. ETFs are regulated investment funds, while ETPs encompass a broader category with different regulatory frameworks. Investors should carefully consider the specific product's characteristics and risks before investing.",
        sortOrder: 2,
        region: ["United Kingdom", "United States", "Canada", "Sweden", "Spain", "Slovenia", "Slovakia", "Portugal", "Poland", "Norway", "Netherlands", "Malta", "Luxembourg", "Italy", "Ireland", "Greece", "Germany", "France", "Finland", "Estland", "Denmark", "Cyprus", "Belgium", "Austria", "Other Country", "Liechtenstein"],
      },
    ],
    "Investor Protection": [
      {
        category: "Investor Protection",
        question: "Is every unit of Fineqia’s issued ETNs collateralised/backed by actual cryptocurrency? ",
        answer: "Yes, for every unit of Fineqia’s ETNs there is a pre-defined amount of the underlying cryptocurrency kept in regulated custody with Copper AG, a specialised regulated custodian purpose built for the safekeeping of digital assets. Copper AG is regulated in Switzerland. These custodied assets serve as the exclusive collateral to back the ETN units issued.",
        sortOrder: 3,
        region: ["United Kingdom", "United States", "Canada", "Sweden", "Spain", "Slovenia", "Slovakia", "Portugal", "Poland", "Norway", "Netherlands", "Malta", "Luxembourg", "Italy", "Ireland", "Greece", "Germany", "France", "Finland", "Estland", "Denmark", "Cyprus", "Belgium", "Austria", "Other Country", "Liechtenstein"],
      },
    ],
    Staking: [
      {
        category: "Staking",
        question: "What does staking mean?",
        answer: "Staking allows crypto owners to earn passive income by contributing to the process of confirming that transactions on the blockchain are valid.\n\n",
        sortOrder: 0,
        region: ["Liechtenstein", "Sweden", "Spain", "Slovenia", "Slovakia", "Portugal", "Poland", "Norway", "Netherlands", "Malta", "Luxembourg", "Italy", "Ireland", "Greece", "Germany", "France", "Finland", "Estland", "Denmark", "Cyprus", "Belgium", "Austria", "Liechtenstein"],
      },
    ],
    "Trading Fineqia ETNs": [
      {
        category: "Trading Fineqia ETNs",
        question: "How do I buy Fineqia’s ETN?",
        answer: "You can buy Fineqia’s ETN via your broker or bank using fiat currency on regulated stock exchanges. If you are a professional investor, you can also enquire with the Authorised Participants of the ETN with regards to OTC trades and block trading facilities.",
        sortOrder: 4,
        region: ["United Kingdom", "United States", "Canada", "Sweden", "Spain", "Slovenia", "Slovakia", "Portugal", "Poland", "Norway", "Netherlands", "Malta", "Luxembourg", "Italy", "Ireland", "Greece", "Germany", "France", "Finland", "Estland", "Denmark", "Cyprus", "Belgium", "Austria", "Other Country", "Liechtenstein"],
      },
      {
        category: "Trading Fineqia ETNs",
        question: "How is on exchange liquidity guaranteed?",
        answer: "A dedicated market maker provides a guaranteed two-way price on exchange and Authorised Participants who compete to give the best bid-offer spread all ensure there is ample liquidity and ETN pricing.  ",
        sortOrder: 5,
        region: ["United Kingdom", "United States", "Canada", "Sweden", "Spain", "Slovenia", "Slovakia", "Portugal", "Poland", "Norway", "Netherlands", "Malta", "Luxembourg", "Italy", "Ireland", "Greece", "Germany", "France", "Finland", "Estland", "Denmark", "Cyprus", "Belgium", "Austria", "Other Country", "Liechtenstein"],
      },
      {
        category: "Trading Fineqia ETNs",
        question: "What is the NAV per unit of Fineqia’s ETN and how is it calculated? ",
        answer: "The net asset value (NAV) of our ETN represents the net USD value per underlying cryptocurrency for each unit of the ETN on a specific date or time as specified in the listing exchange’s published trading business days and market hours. The NAV per unit for Fineqia’s ETN is settled each trading day at market close and determined by the spread price between buy and sell orders.",
        sortOrder: 6,
        region: ["United Kingdom", "United States", "Canada", "Sweden", "Spain", "Slovenia", "Slovakia", "Portugal", "Poland", "Norway", "Netherlands", "Malta", "Luxembourg", "Italy", "Ireland", "Greece", "Germany", "France", "Finland", "Estland", "Denmark", "Cyprus", "Belgium", "Austria", "Other Country", "Liechtenstein"],
      },
      {
        category: "Trading Fineqia ETNs",
        question: "Can I convert my cryptocurrencies into an ETN?",
        answer: "Institutional investors or professional investors can convert their cryptocurrency into units of the ETN via an Authorised Participant. ",
        sortOrder: 7,
        region: ["United Kingdom", "United States", "Canada", "Sweden", "Spain", "Slovenia", "Slovakia", "Portugal", "Poland", "Norway", "Netherlands", "Malta", "Luxembourg", "Italy", "Ireland", "Greece", "Germany", "France", "Finland", "Estland", "Denmark", "Cyprus", "Belgium", "Austria", "Other Country", "Liechtenstein"],
      },
      {
        category: "Trading Fineqia ETNs",
        question: "Is there a minimum investment?",
        answer: "You would need to buy a minimum of 1 unit of the ETN which equates in value to a predefined amount of cryptocurrency.",
        sortOrder: 8,
        region: ["United Kingdom", "United States", "Canada", "Sweden", "Spain", "Slovenia", "Slovakia", "Portugal", "Poland", "Norway", "Netherlands", "Malta", "Luxembourg", "Italy", "Ireland", "Greece", "Germany", "France", "Finland", "Estland", "Denmark", "Cyprus", "Belgium", "Austria", "Other Country", "Liechtenstein"],
      },
      {
        category: "Trading Fineqia ETNs",
        question: "What are the advantages of investing in digital asset ETNs?",
        answer: "Simplicity:",
        sortOrder: 9,
        region: ["United Kingdom", "United States", "Canada", "Sweden", "Spain", "Slovenia", "Slovakia", "Portugal", "Poland", "Norway", "Netherlands", "Malta", "Luxembourg", "Italy", "Ireland", "Greece", "Germany", "France", "Finland", "Estland", "Denmark", "Cyprus", "Belgium", "Austria", "Other Country", "Liechtenstein"],
      },
      {
        category: "Trading Fineqia ETNs",
        question: "What are the risks of investing in Fineqia’s ETNs? ",
        answer: "Like equities, an investor’s capital is at risk, and you may not get back the amount originally invested.",
        sortOrder: 10,
        region: ["United Kingdom", "United States", "Canada", "Sweden", "Spain", "Slovenia", "Slovakia", "Portugal", "Poland", "Norway", "Netherlands", "Malta", "Luxembourg", "Italy", "Ireland", "Greece", "Germany", "France", "Finland", "Estland", "Denmark", "Cyprus", "Belgium", "Austria", "Other Country", "Liechtenstein"],
      },
    ],
  };

  return (
    <Layout darkModeFooter={true} socials={getContent("socialMedia")} className="position-relative">
      <div className="position-relative pt-5">
        <div className="container position-relative  pt-5 px-3">
          <Breadcrumb />
          <h1 className="pb-3 pb-lg-4">FAQ</h1>
          <div className="mb-5">
            <div className="accordion" id="accordionDefault">
              {faqContentStaticFallback &&
                Object.entries(faqContentStaticFallback)
                  .filter((item) => item[1].filter((j) => j.region.includes(region)).length)
                  .map((item, index) => {
                    return (
                      <div key={index} className="mb-5">
                        <h4>{item[0]}</h4>
                        {item[1]
                          .filter((j) => j.region.includes(region))
                          .map((j, i) => {
                            return (
                              <div className="accordion-item" key={i}>
                                <h3 className="accordion-header" id={`heading${item[0] - i}`}>
                                  <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target={`#collapse${item[0] + i}`} aria-expanded="false" aria-controls={`collapse${item[0] + i}`}>
                                    {j.question}
                                  </button>
                                </h3>
                                <div className="accordion-collapse collapse" id={`collapse${item[0] + i}`} aria-labelledby={`heading${item[0] + i}`} data-bs-parent="#accordionDefault">
                                  <div className="accordion-body">{j.answer}</div>
                                </div>
                              </div>
                            );
                          })}
                      </div>
                    );
                  })}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

const groupBy = function (xs, key) {
  return xs.reduce(function (rv, x) {
    (rv[x[key]] = rv[x[key]] || []).push(x);
    return rv;
  }, {});
};
export const getStaticProps = async () => {
  const response = await fetchContent({
    components: ["faQs", "socialMedia"],
  });

  // map and sort to match logic
  // - The sections should be based on FAQ Category from the CMS (Aphabetically is good)
  // - The actual questions/answers will be based on the sort order (i.e. anything = or > 1)
  const getContent = (type) => response.find((item) => item.type === type);
  const socialContent = getContent("socialMedia");
  let content = getContent("faQs");
  content = content.data?.items || [];
  content = content
    .map((d) => d.fields)
    .filter((d) => d.faq !== "ABC Glossary")
    .map((d) => ({
      category: d.faqCategory[0] || "",
      question: d.faq || "",
      answer: d.faqAnswer.content[0].content[0].value || "",
      sortOrder: d.sortOrder,
      region: d.faqRegion.filter((r) => r.fields).map((r) => r.fields.regionOrCountryName),
    }));
  content = groupBy(content, "category");
  content = Object.fromEntries(Object.entries(content).sort());
  Object.values(content).forEach((c) => {
    c = c.sort((a, b) => a.sortOrder - b.sortOrder);
  });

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

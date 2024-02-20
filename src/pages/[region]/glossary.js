import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";

export default function Glossary({ content, socialContent }) {
  return (
    <Layout darkModeFooter={true} socials={socialContent}>
      <div className="position-relative pt-5  ">
        <div className="container position-relative  pt-5 px-3">
          <Breadcrumb />
          <section className="mb-lg-5">
            <div className="row align-items-end gy-3 mb-4 pb-lg-3 pb-1 pt-5 px-5">
              <ul>
                <li className="mb-4">
                  <strong>A</strong> - What is an Altcoin: Short for &quot;alternative&quot; this refers to any other crypto or digital asset other than Bitcoin. Altcoins, for example, can include assets characterized as &quot;stable coins&quot;, &quot;security tokens&quot;, &quot;exchange tokens&quot;, &quot;utility tokens&quot; and &quot;meme coins&quot; which are all regulated in different ways across different jurisdictions.
                </li>
                <li className="mb-4">
                  <strong>B</strong> - What is Blockchain: blockchain is a digital ledger made up of blocks, where each new block of data includes all the data from previous blocks in a chain, hence &quot;block&quot; &quot;chain&quot;. The reason blockchains are so innovative is because they make any &quot;double counting&quot; of data impossible. Blockchains also exist as &quot;distributed ledgers&quot; whereby their data is recorded across multiple computers, meaning they are very secure and almost impossible to hack. It is a rule of thumb that each digital asset exists on its own blockchain or another blockchain, for example Ethereum.
                </li>
                <li className="mb-4">
                  <strong>C</strong> - What is Cryptography: An academic discipline or the science that secures and authenticates data through encryption, making data private i.e. it takes plain text or data and transforms it into an unreadable format. With cryptography you can keep digital information secure and private, so that data is only seen or verified by people that are supposed to see it. Data is secured by cryptographic keys that allow users to encrypt, decrypt and authenticate data. It is the backbone of blockchain technology and why cryptocurrencies (e.g. Bitcoin) and digital assets are so secure.
                </li>
                <li className="mb-4">
                  <strong>D</strong> - What is a dApp: dApp stands for &quot;decentralised application&quot; and is similar to any other application that you may have on a mobile telephone. However, dApps are built on blockchains or distributed ledgers, meaning they are decentralised, as opposed to a centralised piece of software provided by technology companies such as Microsoft or Google. Due to the very fact that dApps are decentralised there is no single point of failure, meaning if one node hosting the data within the application goes down, data will not be compromised and the dApp will continue to function as the other nodes host the application&apos;s data. There are many dApps from gaming applications such as Axie Infinity to NFT marketplaces such as OpenSea.
                </li>
                <li className="mb-4">
                  <strong>D</strong> - What is DeFi: Decentralized Finance (aka &quot;DeFi&quot;) refers to a new approach to the world of finance that aims to create an open and permissionless financial system using blockchain technology and crypto assets. DeFi uses smart contracts and decentralised applications (dApps) to offer financial services built on blockchain platforms, meaning they do not need intermediaries such as banks or brokers. Examples of DeFi applications include borrowing and lending services, decentralized exchanges (aka DEXS) and yield farming.
                </li>
                <li className="mb-4">
                  <strong>E</strong> - What is an ETF: ETF stands for &quot;Exchange Traded Fund&quot; which is part of the broader &quot;Exchange Traded Product&quot; (ETP) family, which includes &quot;Exchange Traded Notes&quot; (ETN). ETFS can represent the price of either an individual underlying asset (e.g. gold, Bitcoin or oil) or a basket of assets (e.g. the Nasdaq index, selection of stocks in the pharmaceutical sector or a selection of cryptocurrencies and digital assets) and they trade on a recognised stock exchange as a single tradable product with one price. Whilst ETFs hold the underlying assets within the fund, ETNS are debt securities collateralised by their underlying assets.
                </li>
                <li className="mb-4">
                  <strong>F</strong> - What is Fiat: The literal translation of the word &quot;Fiat&quot; is &quot;let it be done&quot; and the term refers to a country&apos;s currency or legal tender e.g. the US Dollar or the UK&apos;s Pound Sterling. Fiat currencies are not asset backed, but backed and controlled by their country&apos;s central bank who can increase or decrease the supply of that currency via quantitative easing or tightening.
                </li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}

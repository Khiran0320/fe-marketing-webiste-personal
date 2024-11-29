import Head from "next/head";
import { useEffect, useState } from "react";
import Conesnt from "./consent";
import Footer from "./footer";
import Header from "./header";

import { consentAtom } from "@utils/atom";
import { useAtom } from "jotai";
import SocialMedia from "./social";

export default function Layout({ children, title = "Fineqia", darkModeFooter = false, page, socials, social = true }) {
  const [data, setData] = useState(null);
  const [show, setShow] = useAtom(consentAtom);

  useEffect(() => {
    const loadData = async () => {
      const hasSubdomainProd = window.location.hostname === "www.fineqia.com";
      const response = await fetch(`${hasSubdomainProd ? `https://www.fineqia.com/api/` : process.env.NEXT_PUBLIC_API_URL}loader?needs=cookies`);
      const content = await response.json();
      setData(content.data);
    };
    loadData();
  }, [setShow, show]);

  return (
    <>
      <Head>
        <meta charSet="utf-8" />
        <meta name="google-site-verification" content="xsN4zgiLNbGfn8-Z6PaSinRmhPwRHgeLSCrO42UvlHo" />
        <meta name="description" content="Fineqia is a digital asset business that builds and targets investments in early and growth stage technology companies that will be part of the next generation of the Internet. Publicly listed in Canada (CSE: FNQ) with quoted symbols on the Nasdaq and the Frankfurt Stock Exchange, Fineqia's portfolio of investments includes businesses at the forefront of tokenization, blockchain technology, NFTs, AI, and fintech."/>
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      </Head>
      <Header />
      {children}
      {social && <SocialMedia content={socials} />}
      <Footer page={data} darkMode={darkModeFooter} />
      <Conesnt visible={show} />
    </>
  );
}

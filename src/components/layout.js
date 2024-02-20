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
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}loader?needs=cookies`);
      const content = await response.json();
      setData(content.data);
    };
    loadData();
  }, [setShow, show]);

  return (
    <>
      <Head>
        <meta charSet="utf-8" />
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

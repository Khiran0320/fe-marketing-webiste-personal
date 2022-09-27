import Head from "next/head";
import { useEffect, useState } from "react";
import Conesnt from "./consent";
import Footer from "./footer";
import Header from "./header";

import { useAtom } from "jotai";
import { consentAtom } from "../utils/atom";

export default function Layout({ children, title = "Fineqia", darkModeFooter = false, page }) {
  const [data, setData] = useState(null);
  const [show, setShow] = useAtom(consentAtom);

  useEffect(() => {
    const reqion = localStorage.getItem("region");
    const investor = localStorage.getItem("investor");
    if ((!reqion || !investor) && !location.pathname.includes("legal")) {
      setShow(true);
      document.body.classList.add("has-modal-open");
    }

    const loadData = async () => {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}loader?needs=cookies`);
      const content = await response.json();
      setData(content.data);
    };
    loadData().catch((e) => console.log(e));
  }, [setShow, show]);

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      </Head>
      <Header />
      {children}
      <Footer page={data} darkMode={darkModeFooter} />
      <Conesnt visible={show} />
    </>
  );
}

import Head from "next/head";
import { useEffect, useState } from "react";
import Footer from "./footer";
import Header from "./header";

export default function Layout({ children, title = "Fineqia", darkModeFooter = false, page }) {
  const [data, setData] = useState(null);
  useEffect(() => {
    const loadData = async () => {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}loader?needs=cookies`);
      const content = await response.json();
      setData(content.data);
    };
    loadData().catch((e) => console.log(e));
  }, []);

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
    </>
  );
}

import Head from "next/head";
import Footer from "./footer";
import Header from "./header";

export default function Layout({ children, title = "Fineqia" }) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      </Head>
      <Header />
      {children}
      <Footer />
    </>
  );
}

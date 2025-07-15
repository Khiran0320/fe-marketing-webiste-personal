import Head from "next/head";
import { useEffect, useState } from "react";
import Consent from "./consent";
import Footer from "./footer";
import Header from "./header";
import SocialMedia from "./social";
import { useAtom } from "jotai";
import { consentAtom } from "@utils/atom";
import "../styles/Hero.module.css";

export default function Layout({
  children,
  title = "Fineqia",
  darkModeFooter = false,
  socials,
  social = true,
}) {
  const [pageData, setPageData] = useState(null);
  const [showConsent, setShowConsent] = useAtom(consentAtom);

  useEffect(() => {
    const fetchConsentData = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}loader?needs=cookies`
        );
        const result = await response.json();
        setPageData(result.data);
      } catch (error) {
        console.error("Failed to fetch consent data:", error);
      }
    };

    fetchConsentData();

    if (typeof window !== "undefined") {
      const hasConsented = sessionStorage.getItem("consentAgreed");
      const consentRegion = sessionStorage.getItem("consentRegion");
      const path = window.location.pathname;
      const region = path.split("/")[1];

      const shouldShow =
        !hasConsented || !consentRegion || region === "en" || region === "" || path === "/";

      if (shouldShow) {
        setShowConsent(true);
        document.body.classList.add("has-modal-open");
      }
    }
  }, [setShowConsent]);

  return (
    <>
      <Head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <title>{title}</title>
      </Head>
      <Header />
      {children}
      {social && <SocialMedia content={socials} />}
      <Footer page={pageData} darkMode={darkModeFooter} />
      <Consent visible={showConsent} />
    </>
  );
}

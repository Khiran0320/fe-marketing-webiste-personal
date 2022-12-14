import { consentAtom, flagAtom, investorAtom, regionAtom } from "@utils/atom";
import { useAtom } from "jotai";
import Head from "next/head";
import Script from "next/script";
import NextNProgress from "nextjs-progressbar";
import { useEffect, useState } from "react";
import CookieConsent from "react-cookie-consent";

import "../styles/globals.css";

function MyApp({ Component, pageProps }) {
  const [cookie, setCookie] = useState(null);
  const [flag, setFlag] = useAtom(flagAtom);
  const [region, setRegion] = useAtom(regionAtom);
  const [theme, setTheme] = useState(false);
  const [investor, setInvestor] = useAtom(investorAtom);
  const [show, setShow] = useAtom(consentAtom);

  useEffect(() => {
    let mode = window.localStorage.getItem("mode"),
      root = document.getElementsByTagName("html")[0];
    if (mode !== undefined && mode === "dark") {
      root.classList.add("dark-mode");
      setTheme(true);
    } else {
      root.classList.remove("dark-mode");
      setTheme(true);
    }

    const locate = location.pathname.split("/")[1];
    if (locate === "ca") {
      localStorage.setItem("consentValues", JSON.stringify({ investor: "Individual Investor", region: "Canada" }));
    }
    if (locate === "eu") {
      localStorage.setItem("consentValues", JSON.stringify({ investor: "Individual Investor", region: "European Union" }));
    }
    if (locate === "uk") {
      localStorage.setItem("consentValues", JSON.stringify({ investor: "Individual Investor", region: "United Kingdom" }));
    }
    if (locate === "us") {
      localStorage.setItem("consentValues", JSON.stringify({ investor: "Individual Investor", region: "United States" }));
    }
    if (locate === "li") {
      localStorage.setItem("consentValues", JSON.stringify({ investor: "Individual Investor", region: "Liechtenstein" }));
    }
    if (locate === "un") {
      localStorage.setItem("consentValues", JSON.stringify({ investor: "Individual Investor", region: "Rest of the World" }));
    }

    const cookies = async () => {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}loader?needs=websiteCookies`);
      const content = await response.json();
      setCookie(content.data[0].fields);
    };

    const consentValueFromMemory = JSON.parse(localStorage.getItem("consentValues"));
    if (consentValueFromMemory) {
      let flag = consentValueFromMemory.region?.slice(0, 2).toLowerCase() || "eu";
      setFlag(flag);
      setRegion(consentValueFromMemory.region || "Canada");
      setInvestor(consentValueFromMemory.investor);
    } else {
      setFlag("ca");
      setRegion("Canada");
    }

    cookies();
  }, [region, setFlag, setInvestor, setRegion, setShow]);

  return (
    <>
      <Head>
        <title>Fineqia</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        {/* favicon */}
        {/* <link rel="mask-icon" href="assets/favicon/safari-pinned-tab.svg" color="#6366f1" /> */}
        <link rel="shortcut icon" href="/assets/favicon/fineqia_blue.png" />
      </Head>

      <Script src="https://www.googletagmanager.com/gtag/js?id=G-MRZFG68Z58" strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', 'G-MRZFG68Z58');
        `}
      </Script>

      <NextNProgress color="#000" startPosition={0.3} stopDelayMs={300} height={5} showOnShallow={true} />
      {theme && <Component {...pageProps} />}

      {cookie && (
        <CookieConsent buttonText={cookie.cookieButton} style={{ background: "black" }} buttonStyle={{ fontWeight: "bold", color: "white", background: "#f99172" }}>
          {cookie.cookieText}
        </CookieConsent>
      )}

      {/* Vendor Scripts */}
      <Script src="/assets/vendor/bootstrap/dist/js/bootstrap.bundle.min.js" />
      <Script src="/assets/vendor/smooth-scroll/dist/smooth-scroll.polyfills.min.js" />
      <Script src="/assets/vendor/rellax/rellax.min.js" />
      <Script src="/assets/vendor/jarallax/dist/jarallax.min.js" />
      <Script src="/assets/vendor/@lottiefiles/lottie-player/dist/lottie-player.js" />
      <Script src="/assets/vendor/swiper/swiper-bundle.min.js" />

      {/* Main Theme Script */}
      {/* <Script async src="/assets/js/theme.min.js" /> */}
    </>
  );
}

export default MyApp;

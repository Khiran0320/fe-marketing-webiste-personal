import { consentAtom, flagAtom, investorAtom, regionAtom } from "@utils/atom";
import { useAtom } from "jotai";
import { SessionProvider } from "next-auth/react";
import Head from "next/head";
import Script from "next/script";
import NextNProgress from "nextjs-progressbar";
import { useEffect, useState } from "react";
import CookieConsent from "react-cookie-consent";
import "../styles/etn.css";
import "../styles/globals.css";

function MyApp({ Component, pageProps }) {
  const [cookie, setCookie] = useState(null);
  const [flag, setFlag] = useAtom(flagAtom);
  const [region, setRegion] = useAtom(regionAtom);
  const [theme, setTheme] = useState(false);
  const [splash, setSplash] = useState(false);
  const [splashReady, setSplashReady] = useState(false);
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

    async function setTextAnimation(duration) {
      setSplash(false);
      await new Promise((r) => setTimeout(r, duration * 1000 + 1000));
      setSplashReady(false);
      sessionStorage.setItem("splashcookie", "yes");
    }

    const splashActivated = sessionStorage.getItem("splashcookie");
    if (splashActivated !== "yes") {
      setSplash(true);
      setSplashReady(true);
      setTextAnimation(2);
    }

    const locate = location.pathname.split("/")[1];

    if (locate === "ca" || !locate) {
      setRegion("Canada");
      setFlag("ca");
    }
    if (locate === "eu") {
      setRegion("European Union");
      setFlag("eu");
    }
    if (locate === "uk") {
      setRegion("United Kingdom");
      setFlag("uk");
    }
    if (locate === "us") {
      setRegion("United States");
      setFlag("us");
    }
    if (locate === "li") {
      setRegion("Liechtenstein");
      setFlag("li");
    }
    if (locate === "xx") {
      setRegion("Other Country");
      setFlag("xx");
    }
    if (locate === "se") {
      setRegion("Sweden");
      setFlag("se");
    }
    if (locate === "es") {
      setRegion("Spain");
      setFlag("es");
    }
    if (locate === "sl") {
      setRegion("Slovenia");
      setFlag("sl");
    }
    if (locate === "sk") {
      setRegion("Slovakia");
      setFlag("sk");
    }
    if (locate === "pt") {
      setRegion("Portugal");
      setFlag("pt");
    }
    if (locate === "pl") {
      setRegion("Poland");
      setFlag("pl");
    }
    if (locate === "no") {
      setRegion("Norway");
      setFlag("no");
    }
    if (locate === "nl") {
      setRegion("Netherlands");
      setFlag("nl");
    }
    if (locate === "mt") {
      setRegion("Malta");
      setFlag("mt");
    }
    if (locate === "lu") {
      setRegion("Luxembourg");
      setFlag("lu");
    }
    if (locate === "it") {
      setRegion("Italy");
      setFlag("it");
    }
    if (locate === "ir") {
      setRegion("Ireland");
      setFlag("ir");
    }
    if (locate === "gr") {
      setRegion("Greece");
      setFlag("gr");
    }
    if (locate === "de") {
      setRegion("Germany");
      setFlag("de");
    }
    if (locate === "fr") {
      setRegion("France");
      setFlag("fr");
    }
    if (locate === "fi") {
      setRegion("Finland");
      setFlag("fi");
    }
    if (locate === "ee") {
      setRegion("Estland");
      setFlag("ee");
    }
    if (locate === "dk") {
      setRegion("Denmark");
      setFlag("dk");
    }
    if (locate === "cy") {
      setRegion("Cyprus");
      setFlag("cy");
    }
    if (locate === "be") {
      setRegion("Belgium");
      setFlag("be");
    }
    if (locate === "at") {
      setRegion("Austria");
      setFlag("at");
    }

    const cookies = async () => {
      const hasSubdomainProd = window.location.hostname === "www.fineqia.com";
      const response = await fetch(`${hasSubdomainProd ? `https://www.fineqia.com/api/` : process.env.NEXT_PUBLIC_API_URL}loader?needs=websiteCookies`);
      const content = await response.json();
      setCookie(content.data[0].fields);
    };

    // display consent on app start
    // const consentAgreed = sessionStorage.getItem("consentAgreed");
    // const consentRegion = sessionStorage.getItem("consentRegion");

    // if (consentAgreed !== "yes" || consentRegion !== tempregion) {
    //   if (!window.location.pathname.includes("legal")) setShow(true);
    // }

    cookies();
  }, [region, setFlag, setInvestor, setRegion, setShow]);

  return (
    <>
      <Head>
        <title>Fineqia</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        {/* Favicons */}
        <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon/fineqia_blue.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/assets/favicon/fineqia_blue.png" />
        <link rel="apple-touch-icon" href="/assets/favicon/fineqia_blue.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#ffffff" />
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
      <SessionProvider session={pageProps.session} basePath="/api/auth">
        {theme && <Component {...pageProps} />}
      </SessionProvider>

      {splashReady && (
        <div className="splash splash__content">
          <video autoPlay muted loop id="myVideo">
            <source src="assets/bg_vid.mp4" type="video/mp4" />
          </video>
          <img src="assets/splash_logo_anim.gif" alt="" />
        </div>
      )}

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

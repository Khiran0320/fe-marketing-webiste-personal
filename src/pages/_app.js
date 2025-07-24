import { useAtom } from "jotai";
import { useEffect, useState } from "react";
import Head from "next/head";
import Script from "next/script";
import NextNProgress from "nextjs-progressbar";
import CookieConsent from "react-cookie-consent";
import { SessionProvider } from "next-auth/react";

import { consentAtom, flagAtom, investorAtom, regionAtom } from "@utils/atom";

import "../styles/etn.css";
import "../styles/globals.css";

const regionMap = {
  ca: ["Canada", "ca"],
  eu: ["European Union", "eu"],
  cz: ["Czech Republic", "cz"],
  uk: ["United Kingdom", "uk"],
  us: ["United States", "us"],
  li: ["Liechtenstein", "li"],
  xx: ["Other Country", "xx"],
  se: ["Sweden", "se"],
  es: ["Spain", "es"],
  sl: ["Slovenia", "sl"],
  sk: ["Slovakia", "sk"],
  pt: ["Portugal", "pt"],
  pl: ["Poland", "pl"],
  no: ["Norway", "no"],
  nl: ["Netherlands", "nl"],
  mt: ["Malta", "mt"],
  lu: ["Luxembourg", "lu"],
  it: ["Italy", "it"],
  ir: ["Ireland", "ir"],
  gr: ["Greece", "gr"],
  de: ["Germany", "de"],
  fr: ["France", "fr"],
  fi: ["Finland", "fi"],
  ee: ["Estland", "ee"],
  dk: ["Denmark", "dk"],
  cy: ["Cyprus", "cy"],
  be: ["Belgium", "be"],
  at: ["Austria", "at"],
};

function MyApp({ Component, pageProps }) {
  const [cookie, setCookie] = useState(null);
  const [theme, setTheme] = useState(false);
  const [splash, setSplash] = useState(false);
  const [splashReady, setSplashReady] = useState(false);

  const [flag, setFlag] = useAtom(flagAtom);
  const [region, setRegion] = useAtom(regionAtom);
  const [investor, setInvestor] = useAtom(investorAtom);
  const [show, setShow] = useAtom(consentAtom);

  useEffect(() => {
    const root = document.documentElement;
    const mode = localStorage.getItem("mode");

    root.classList.toggle("dark-mode", mode === "dark");
    setTheme(true);

    const hasConsented = sessionStorage.getItem("consentAgreed");
    const consentRegion = sessionStorage.getItem("consentRegion");

    if (!hasConsented || !consentRegion) {
      setShow(true);
      document.body.classList.add("has-modal-open");
    } else {
      setRegion(consentRegion);
      setInvestor(sessionStorage.getItem("consentInvestor"));
    }

    // Splash animation
    if (sessionStorage.getItem("splashcookie") !== "yes") {
      setSplash(true);
      setSplashReady(true);
      setTimeout(() => {
        setSplash(false);
        setSplashReady(false);
        sessionStorage.setItem("splashcookie", "yes");
      }, 3000); // 2s animation + 1s buffer
    }

    // Set region based on pathname
    if (hasConsented && consentRegion) {
      const locate = window.location.pathname.split("/")[1];
      if (regionMap[locate]) {
        const [regionName, regionFlag] = regionMap[locate];
        setRegion(regionName);
        setFlag(regionFlag);
      }
    }

    // Fetch cookie consent content
    const fetchCookies = async () => {
      const isProd = window.location.hostname === "www.fineqia.com";
      const endpoint = `${isProd ? `https://www.fineqia.com` : process.env.NEXT_PUBLIC_API_URL}/api/loader?needs=websiteCookies`;

      try {
        const res = await fetch(endpoint);
        const data = await res.json();
        setCookie(data.data?.[0]?.fields || null);
      } catch (err) {
        console.error("Failed to load cookie content", err);
      }
    };

    fetchCookies();
  }, [setFlag, setRegion, setInvestor, setShow]);

  return (
    <>
      <Head>
        <title>Fineqia</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="google-site-verification" content="hwltNJ4xzpL8Z29WxH9jEApQ9sAoDt5d2I_ykw6s5Mo" />
        <link rel="icon" href="/favicon.png" sizes="48x48" type="image/png" />
        <link rel="apple-touch-icon" href="/favicon.png" sizes="180x180" />
        <meta name="theme-color" content="#ffffff" />
      </Head>

      {/* Google Analytics */}
      <Script src="https://www.googletagmanager.com/gtag/js?id=G-MRZFG68Z58" strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-MRZFG68Z58');
        `}
      </Script>

      {/* Progress bar */}
      <NextNProgress color="#000" startPosition={0.3} stopDelayMs={300} height={5} showOnShallow={true} />

      {/* Session and Theme wrapper */}
      <SessionProvider session={pageProps.session} basePath="/api/auth">
        {theme && <Component {...pageProps} />}
      </SessionProvider>

      {/* Splash screen */}
      {splashReady && (
        <div className="splash splash__content">
          <video autoPlay muted loop id="myVideo">
            <source src="/assets/bg_vid.mp4" type="video/mp4" />
          </video>
          <img src="/assets/splash_logo_anim.gif" alt="Splash Animation" />
        </div>
      )}

      {/* Cookie Consent */}
      {cookie && (
        <CookieConsent
          buttonText={cookie.cookieButton}
          style={{ background: "black" }}
          buttonStyle={{ fontWeight: "bold", color: "white", background: "#f99172" }}
        >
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
    </>
  );
}

export default MyApp;

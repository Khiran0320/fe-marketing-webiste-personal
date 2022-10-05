import Head from "next/head";
import Script from "next/script";
import "../styles/globals.css";

function MyApp({ Component, pageProps }) {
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

      <Component {...pageProps} />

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

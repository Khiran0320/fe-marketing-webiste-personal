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
        <link rel="apple-touch-icon" sizes="180x180" href="assets/favicon/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="assets/favicon/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="assets/favicon/favicon-16x16.png" />
        <link rel="manifest" href="assets/favicon/site.webmanifest" />
        <link rel="mask-icon" href="assets/favicon/safari-pinned-tab.svg" color="#6366f1" />
        <link rel="shortcut icon" href="assets/favicon/favicon.ico" />
        <meta name="msapplication-TileColor" content="#080032" />
        <meta name="msapplication-config" content="assets/favicon/browserconfig.xml" />
        <meta name="theme-color" content="#ffffff" />
      </Head>

      <Component {...pageProps} />

      {/* Vendor Scripts */}
      <Script src="assets/vendor/bootstrap/dist/js/bootstrap.bundle.min.js" />
      <Script src="assets/vendor/smooth-scroll/dist/smooth-scroll.polyfills.min.js" />
      <Script src="assets/vendor/rellax/rellax.min.js" />
      <Script src="assets/vendor/@lottiefiles/lottie-player/dist/lottie-player.js" />
      <Script src="assets/vendor/swiper/swiper-bundle.min.js" />

      {/* Main Theme Script */}
      {/* <Script async src="assets/js/theme.min.js" /> */}
    </>
  );
}

export default MyApp;

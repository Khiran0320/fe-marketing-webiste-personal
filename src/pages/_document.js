/* eslint-disable @next/next/no-css-tags */
import { Head, Html, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html>
      <Head>
        {/* vendor and theme styles */}
        <link rel="stylesheet" media="screen" href="/assets/vendor/boxicons/css/boxicons.min.css" />
        <link rel="stylesheet" media="screen" href="/assets/vendor/swiper/swiper-bundle.min.css" />
        <link rel="stylesheet" media="screen" href="/assets/css/theme.css" />
        <link href="https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css" rel="stylesheet" />
      </Head>

      <body>
        <main className="page-wrapper">
          <Main />
          <NextScript />
        </main>
      </body>
    </Html>
  );
}

import { useRouter } from "next/router";
import { useEffect } from "react";

export default function Hero({}) {
  let scriptRefArr = [];
  const { route } = useRouter();

  const loadScript = (src) => {
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    if (!scriptRefArr.find((item) => item.url === src)) {
      document.body.appendChild(script);
      scriptRefArr.push({ url: src, script });
    }
  };

  const removeScript = () => {
    scriptRefArr.forEach((item) => {
      if (document.body.contains(item.script)) {
        document.body.removeChild(item.script);
      }
    });
  };

  useEffect(() => {
    if (route) {
      const scripts = ["/assets/smoke.js"];
      for (let item of scripts) {
        loadScript(item);
      }
    }
    return () => {
      if (scriptRefArr.length > 0) {
        removeScript();
      }
    };
  }, [route]);

  return (
    <>
      <section className="position-relative d-flex align-items-center mb-5 py-lg-5 pt-5">
        <canvas></canvas>
        <div className="overlay"></div>
        <div className="container position-relative zindex-4 py-5" style={{ pointerEvents: "none", marginTop: "8rem" }}>
          <div className="row justify-content-md-start justify-content-center">
            <div className="col-md-12 col-sm-8 order-md-1 order-2 d-flex flex-column justify-content-between mt-4 pt-2 text-md-start text-center">
              <div className="mb-md-5 pb-xl-5 mb-4">
                <h1 className="display-1 mb-md-5 mb-3 pb-3 hero-big-text" style={{ color: "white", textAlign: "center" }}>
                  Building the <span className="text-gradient-primary">digital</span> asset ecosystem
                </h1>
                {/* <div className="d-md-flex align-items-md-start flex-sm-column gap-4">
                <Link href="/services" passHref>
                  <a className="btn btn-xl btn-primary flex-shrink-0 me-md-4 mb-md-0 mb-sm-4 mb-3">Find out more</a>
                </Link>
              </div> */}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* <Script src="/assets/smoke.js" strategy="afterInteractive" /> */}
    </>
  );
}

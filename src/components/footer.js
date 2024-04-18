import Logo from "@fragments/logo";
import { uriAction } from "@utils/atom";
import { useAtom } from "jotai";
import Link from "next/link";

export default function Footer({ darkMode, page }) {
  const [uri, setUri] = useAtom(uriAction);
  const rights = page?.filter((item) => item.fields.id === "Rights-Reserved");
  const footerAbout = page?.filter((item) => item.fields.id === "Footer-About");

  return footerAbout ? (
    <>
      <footer className={`footer px-2 pt-2 pb-5 pb-lg-2 mt-2 mt-md-0 ${darkMode ? "dark-mode bg-dark" : ""}`}>
        <div className="container pt-lg-4">
          <div className="row">
            <div className="col-lg-8 col-md-12">
              <div className="text-dark">
                <Logo link={false} />
              </div>
              <p className="fs-sm pb-lg-3 mb-4">{footerAbout[0]?.fields?.content}</p>
            </div>
          </div>
          <p className="fs-xs text-center text-md-start pb-2 pb-lg-0 mb-0">{rights[0]?.fields?.content}</p>
          <div className="fs-xs text-center text-md-start pb-2 pb-lg-0 mb-2 mt-2">
            <Link href="/cookies" passHref legacyBehavior>
              <a style={{ margin: "5px 5px 5px 0" }}>Cookies</a>
            </Link>
            <Link href="/privacy" passHref legacyBehavior>
              <a style={{ margin: "5px" }}> Privacy Policy</a>
            </Link>
          </div>
        </div>
      </footer>
    </>
  ) : null;
}

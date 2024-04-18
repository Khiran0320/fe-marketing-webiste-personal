import { regionAtom, uriAction } from "@utils/atom";
import { regionToURI } from "@utils/regionToURI";
import { useAtom } from "jotai";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect } from "react";

export default function Breadcrumb() {
  const router = useRouter();
  const route = router.route.replace("/", "");
  const [region, setRegion] = useAtom(regionAtom);
  const [uri, setUri] = useAtom(uriAction);

  useEffect(() => {
    setUri(regionToURI(region) || "ca");
  }, [region, setUri]);

  return (
    <nav className="pt-md-2 pt-lg-3 pb-4" aria-label="breadcrumb">
      <ol className="breadcrumb mb-0">
        {route === "[region]/documents" ? (
          <>
            <li className="breadcrumb-item">
              <Link href={`/${regionToURI(region)}`} passHref legacyBehavior>
                <a>
                  <i className="bx bx-home-alt fs-lg me-1"></i>Home
                </a>
              </Link>
            </li>
            <li className="breadcrumb-item active capitalize" aria-current="page">
              Documents
            </li>
          </>
        ) : route === "products/[id]" || route === "[region]/products/[id]" ? (
          <>
            <li className="breadcrumb-item">
              <Link href={`/${regionToURI(region)}`} passHref legacyBehavior>
                <a>
                  <i className="bx bx-home-alt fs-lg me-1"></i>Home
                </a>
              </Link>
            </li>
            <li className="breadcrumb-item active capitalize" aria-current="page">
              <Link href={`/${uri}/products`} passHref legacyBehavior>
                <a>Products</a>
              </Link>
            </li>
            <li className="breadcrumb-item active capitalize" aria-current="page">
              {router.query.id || "Product"}
            </li>
          </>
        ) : (
          <>
            <li className="breadcrumb-item">
              <Link href={`/${regionToURI(region)}`} passHref legacyBehavior>
                <a>
                  <i className="bx bx-home-alt fs-lg me-1"></i>Home
                </a>
              </Link>
            </li>
            <li className="breadcrumb-item active capitalize" aria-current="page">
              {route.split("[region]/").pop()}
            </li>
          </>
        )}
      </ol>
    </nav>
  );
}

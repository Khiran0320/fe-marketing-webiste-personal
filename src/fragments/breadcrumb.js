import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

import { regionAtom } from "@utils/atom";
import { useAtom } from "jotai";

export default function Breadcrumb() {
  const router = useRouter();
  const route = router.route.replace("/", "");
  const [region, setRegion] = useAtom(regionAtom);
  const [uri, setUri] = useState(null);

  useEffect(() => {
    if (region === "Canada") setUri("ca");
    if (region === "European Union") setUri("eu");
    if (region === "United Kingdom") setUri("uk");
  }, [region]);

  console.log(route);

  return (
    <nav className="pt-md-2 pt-lg-3 pb-4 mb-xl-4" aria-label="breadcrumb">
      <ol className="breadcrumb mb-0">
        {route === "[region]/documents" ? (
          <>
            <li className="breadcrumb-item">
              <Link href="/" passHref>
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
              <Link href="/" passHref>
                <a>
                  <i className="bx bx-home-alt fs-lg me-1"></i>Home
                </a>
              </Link>
            </li>
            <li className="breadcrumb-item active capitalize" aria-current="page">
              <Link href={`/${uri}/products`} passHref>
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
              <Link href="/" passHref>
                <a>
                  <i className="bx bx-home-alt fs-lg me-1"></i>Home
                </a>
              </Link>
            </li>
            <li className="breadcrumb-item active capitalize" aria-current="page">
              {route}
            </li>
          </>
        )}
      </ol>
    </nav>
  );
}

import Link from "next/link";
import { useRouter } from "next/router";

export default function Breadcrumb() {
  const router = useRouter();
  const route = router.route.replace("/", "");

  return (
    <nav className="pt-md-2 pt-lg-3 pb-4 mb-xl-4" aria-label="breadcrumb">
      <ol className="breadcrumb mb-0">
        {route === "products/[id]" || route === "[region]/products/[id]" ? (
          <>
            <li className="breadcrumb-item">
              <Link href="/" passHref>
                <a>
                  <i className="bx bx-home-alt fs-lg me-1"></i>Home
                </a>
              </Link>
            </li>
            <li className="breadcrumb-item active capitalize" aria-current="page">
              <Link href="/products" passHref>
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

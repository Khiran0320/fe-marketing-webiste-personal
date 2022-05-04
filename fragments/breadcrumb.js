import Link from "next/link";
import { useRouter } from "next/router";

export default function Breadcrumb() {
  const router = useRouter();
  const route = router.route.replace("/", "");

  return (
    <nav className="pt-md-2 pt-lg-3 pb-4 pb-md-5 mb-xl-4" aria-label="breadcrumb">
      <ol className="breadcrumb mb-0">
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
      </ol>
    </nav>
  );
}

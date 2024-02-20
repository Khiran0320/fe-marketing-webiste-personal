import { regionToURI } from "@utils/regionToURI";
import Link from "next/link";
export default function Logo({ link, region }) {
  return link ? (
    <Link href={`/${regionToURI(region) || "ca"}`} passHref>
      <a className="navbar-brand pe-3" style={{ left: "-15px", position: "relative" }}>
        <img src="/assets/img/fineqia_logo.png" width="150" height="150" alt="Fineqia" />
      </a>
    </Link>
  ) : (
    <div className="navbar-brand pe-3" style={{ left: "-15px", position: "relative" }}>
      <img src="/assets/img/fineqia_logo.png" width="150" height="150" alt="Fineqia" />
    </div>
  );
}

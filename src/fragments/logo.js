import { regionToURI } from "@utils/regionToURI";
import Image from "next/image";
import Link from "next/link";
import styles from "../styles/Logo.module.css";
export default function Logo({ link, region }) {
  return link ? (
    <Link href={`/${regionToURI(region) || "ca"}`} passHref>
      <a className="navbar-brand pe-3" style={{ left: "-15px", position: "relative" }}>
        <Image src="/assets/img/fineqia_blue.png" width="64" height="64" alt="Fineqia" />
        <span className={styles.company}>Fineqia</span>
      </a>
    </Link>
  ) : (
    <div className="navbar-brand pe-3" style={{ left: "-15px", position: "relative" }}>
      <Image src="/assets/img/fineqia_blue.png" width="64" height="64" alt="Fineqia" />
      <span className={styles.company}>Fineqia</span>
    </div>
  );
}

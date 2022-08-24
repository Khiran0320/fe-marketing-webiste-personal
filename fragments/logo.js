import Image from "next/image";
import Link from "next/link";
import styles from "../styles/Logo.module.css";
export default function Logo() {
  return (
    <Link href="/" passHref>
      <a className="navbar-brand pe-3" style={{ left: "-15px", position: "relative" }}>
        <Image src="/assets/img/fineqia_blue.png" style={{ filter: "brightness(0)" }} width="64" height="64" alt="Fineqia" />
        <span className={styles.company}>Fineqia</span>
      </a>
    </Link>
  );
}

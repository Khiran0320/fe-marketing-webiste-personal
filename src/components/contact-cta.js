import { uriAction } from "@utils/atom";
import { useAtom } from "jotai";
import Link from "next/link";

export default function ContactCTA() {
  const [uri, setUri] = useAtom(uriAction);

  return (
    <section className="container mt-5 pt-3 pb-4 pb-md-5" style={{ marginTop: "-156px", transform: 'translateY("156px")' }}>
      <div className="card border-0 bg-gradient-primary">
        <div className="card-body p-md-5 p-4 bg-size-cover" style={{ backgroundImage: "url(assets/img/landing/digital-agency/contact-bg.png)" }}>
          <div className="py-md-5 py-4 text-center">
            <h3 className="h4 fw-normal text-light opacity-75">Want to work with us? Let&apos;s talk</h3>
            <a href="mailto:contact@fineqia.com" className="display-6 text-light">
              contact@fineqia.com
            </a>
            <div className="pt-md-5 pt-4 pb-md-2">
              <Link href={`/${uri}/contact`} passHref>
                <a className="btn btn-lg btn-light">Contact us</a>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

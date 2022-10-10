import { useAtom } from "jotai";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { consentAtom, flagAtom, regionAtom } from "../utils/atom";

export default function Conesnt({ visible }) {
  const [show, setShow] = useAtom(consentAtom);
  const [flag, setFlag] = useAtom(flagAtom);
  const [region, setRegion] = useAtom(regionAtom);
  const [content, setContent] = useState(null);
  const router = useRouter();
  useEffect(() => {
    const loadContent = async () => {
      const contentItems = await fetch(`${process.env.NEXT_PUBLIC_API_URL}loader?needs=productsConsent`);
      const content = await contentItems.json();
      setContent(content.data[0].fields);
      localStorage.setItem("consent-legal", content.data[0].fields.productsLegalNotice);
    };

    loadContent().catch((e) => console.log(e));
    setShow(visible), [visible];
  }, [setShow, visible]);

  function close(e) {
    e.preventDefault();
    setShow(false);
    document.body.classList.remove("has-modal-open");
    document.body.classList.remove("route:products");
  }

  function submit(e) {
    e.preventDefault();
    const region = document.querySelector("#region").value;
    const investor = document.querySelector("#investor_type").value;
    localStorage.setItem("region", region);
    localStorage.setItem("investor", investor);
    let flag = region?.slice(0, 2).toLowerCase() || "eu";
    if (flag === "un") flag = "gb";
    if (flag === "al") flag = "xx";
    setFlag(flag);
    setRegion(region || "European Union");

    // check if route exists, if so proceed
    const redirectTo = document.body.classList.value.split("route:")[1];
    if (redirectTo) router.push(`/${redirectTo}`);
    document.body.classList.remove("has-modal-open");
    document.body.classList.remove("route:products");
    setShow(false);
  }

  return (
    <div className={`modal fade ${show ? "show-me" : null}`} id="modalId" tabIndex="-1" role="dialog">
      <div className="modal-dialog modal-dialog-centered" role="document">
        <div className="modal-content">
          <div className="modal-header">
            <div>
              <h3>Consent Preferences</h3>
              <p>Global company. Please select your region and investor type to help us show you suitable content.</p>
            </div>
            <button className="btn-close" type="button" data-bs-dismiss="modal" onClick={close} aria-label="Close"></button>
          </div>

          <div className="modal-body tab-content py-4">
            <form className="tab-pane fade show active" autoComplete="off" id="signin" onSubmit={submit}>
              <div className="mb-3">
                <label className="form-label">Country or Region</label>
                <div className="input-group">
                  <select className="form-select" id="region" defaultValue={"default"}>
                    <option disabled value="default" hidden>
                      Select your country/region
                    </option>
                    {content &&
                      content.countryOrRegion.map((item, index) => {
                        return <option key={index}>{item.fields.regionOrCountryName}</option>;
                      })}
                  </select>
                </div>
              </div>
              <div className="mb-5">
                <label className="form-label">Investor Type</label>
                <div className="input-group">
                  <select className="form-select" id="investor_type" defaultValue={"default"}>
                    <option disabled value="default" hidden>
                      Select your investor type
                    </option>
                    {content && content.investorType.map((item, index) => <option key={index}>{item.fields.userType}</option>)}
                  </select>
                </div>
              </div>
              <button className="btn btn-primary d-block w-100 mb-3" style={{ background: "#a1bfbe", borderColor: "#a1bfbe" }} type="submit">
                Confirm
              </button>
              <small>
                By clicking confirm, you acknowledge our{" "}
                <a href="/legal" target="_blank" style={{ color: "#f16f47" }}>
                  legal notice
                </a>
                .
              </small>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

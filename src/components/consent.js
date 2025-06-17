import { consentAtom, consentExtraAtom, excludeRegion, flagAtom, investorAtom, regionAtom, uriAction } from "@utils/atom";
import { regionToURI } from "@utils/regionToURI";
import { useAtom } from "jotai";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function Conesnt({ visible }) {
  const [show, setShow] = useAtom(consentAtom);
  const [extra, setExtra] = useAtom(consentExtraAtom);
  const [excluded, setExcluded] = useAtom(excludeRegion);
  const [flag, setFlag] = useAtom(flagAtom);
  const [region, setRegion] = useAtom(regionAtom);
  const [investor, setInvestor] = useAtom(investorAtom);
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uri, setUri] = useAtom(uriAction);
  const router = useRouter();


  useEffect(() => {
    const loadContent = async () => {
      // Set default values on website start
      const existingRegion = sessionStorage.getItem("consentRegion");
      const existingInvestor = sessionStorage.getItem("consentInvestor");

      // Set defaults if not already set
      if (!existingRegion) {
        sessionStorage.setItem("consentRegion", "Canada");
        setRegion("Canada");
      }

      if (!existingInvestor) {
        sessionStorage.setItem("consentInvestor", "Individual Investor");
        setInvestor("Individual Investor");
      }

      const contentItems = await fetch(`${process.env.NEXT_PUBLIC_API_URL}loader?needs=productsConsent`);
      const content = await contentItems.json();
      setContent(content.data[0].fields);
      localStorage.setItem("consent-legal", content.data[0].fields.productsLegalNotice);

      // Set investor from sessionStorage (which now has default if it was empty)
      setInvestor(sessionStorage.getItem("consentInvestor"));
    };
    loadContent();
  }, [setInvestor, setContent, setRegion]);

  async function submit(e) {
    e.preventDefault();

    // Use state values instead of DOM queries for better reliability
    const selectedRegion = region;
    const selectedInvestor = investor;

    setUri(regionToURI(selectedRegion));
    sessionStorage.setItem("consentAgreed", "yes");
    sessionStorage.setItem("consentRegion", selectedRegion);
    sessionStorage.setItem("consentInvestor", selectedInvestor);
    setLoading(true);

    const shouldRedirectToContacts = (
      (selectedInvestor === "Individual Investor" && ["United Kingdom",
        "Other Country",
        "United States",
        "Canada",
        "European Union",
        "Liechtenstein", "Sweden", "Spain", "Slovenia", "Slovakia", "Portugal", "Poland", "Greece", "Finland", "Estland"
      ].includes(selectedRegion)) ||
      (selectedInvestor === "Institutional Investor" && ["United Kingdom",
        "Other Country",
        "United States",
        "Canada",
        "European Union",
        "Liechtenstein", "Sweden", "Spain", "Slovenia", "Slovakia", "Portugal", "Poland", "Greece", "Finland", "Estland"].includes(selectedRegion)) ||
      (selectedInvestor === "Other" && ["United Kingdom",
        "Other Country",
        "United States",
        "Canada",
        "European Union",
        "Liechtenstein", "Sweden", "Spain", "Slovenia", "Slovakia", "Portugal", "Poland", "Greece", "Finland", "Estland"].includes(selectedRegion))
    );

    if (shouldRedirectToContacts) {
      window.location.href = `/${regionToURI(selectedRegion)}`;
      return;
    }

    if (window.location.pathname.split("/").length > 2) {
      if (window.location.pathname.includes(`/products/`)) {
        window.location.href = `/${regionToURI(selectedRegion)}`;
        // window.location.href = `/${regionToURI(selectedRegion)}/products/${window.location.pathname.split("/").pop()}`;
      } else {
        // window.location.href = `/${regionToURI(selectedRegion)}/products/ADA%20ETN`;
        window.location.href = `/${regionToURI(selectedRegion)}`;
      }
    } else {
      // window.location.href = `/${regionToURI(selectedRegion)}/products/ADA%20ETN`;
      window.location.href = `/${regionToURI(selectedRegion)}`;
    }
  }



  return (
    <div className={`modal fade ${show ? "show-me" : null}`} id="modalId" tabIndex="-1" role="dialog">
      <div className="modal-dialog modal-dialog-centered" role="document">
        {loading ? (
          <div className="modal-content">
            <div className="modal-header">
              <div>
                <h3>Please wait...</h3>
                <p>Loading products, services and content based on your selected domicile/region and investor type.</p>
              </div>
            </div>
            <span className="consent-loader"></span>
          </div>
        ) : (
          <div className="modal-content">
            <div className="modal-header">
              <div>
                <h3>Consent Preferences</h3>
                <p style={{ marginBottom: "0" }}>{content && content.consentDescription}</p>
                {extra && <small style={{ color: "#f16f47", marginTop: "15px", display: "block" }}>{extra}</small>}
              </div>
            </div>
            <div className="modal-body tab-content py-4">
              <form className="tab-pane fade show active" autoComplete="off" id="signin" onSubmit={submit}>
                <div className="mb-3">
                  <label className="form-label">Domicile or Region</label>
                  <div className="input-group">
                    <select 
                      className="form-select" 
                      id="region" 
                      value={region || ""} 
                      onChange={(e) => setRegion(e.target.value)}
                    >
                      <option disabled value="">Select your country/region</option>
                      {content &&
                        content.countryOrRegion
                          .filter(item => item.fields?.regionOrCountryName) // Filter out items without names
                          .map((item, index) => (
                            <option key={index} value={item.fields.regionOrCountryName}>
                              {item.fields.regionOrCountryName}
                            </option>
                          ))}
                    </select>
                    <small className="form-text text-muted" style={{ padding: "0 5px" }}>
                      Note: Please select the option &quot;Other Country&quot; if your country is not listed
                    </small>
                  </div>
                </div>
                <div className="mb-5">
                  <label className="form-label">Investor Type</label>
                  <div className="input-group">
                    <select 
                      className="form-select" 
                      id="investor_type" 
                      value={investor || ""} 
                      onChange={(e) => setInvestor(e.target.value)}
                    >
                      <option disabled value="">Select your investor type</option>
                      {content && content.investorType.map((item, index) => (
                        <option key={index} value={item.fields?.userType || ""}>
                          {item.fields?.userType}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <button className="btn btn-primary d-block w-100 mb-3" style={{ background: "#a1bfbe", borderColor: "#a1bfbe" }} type="submit">
                  Confirm
                </button>
                <small>
                  By clicking confirm, you acknowledge our{" "}
                  <Link href={`/${uri}/legal`} passHref legacyBehavior>
                    <a target="_blank" style={{ color: "#f16f47" }}>
                      disclaimer and legal notice
                    </a>
                  </Link>
                  .
                </small>
                </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
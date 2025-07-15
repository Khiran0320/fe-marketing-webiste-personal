import {
  consentAtom,
  consentExtraAtom,
  excludeRegion,
  flagAtom,
  investorAtom,
  regionAtom,
  uriAction,
} from "@utils/atom";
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

  const [selectedRegion, setSelectedRegion] = useState("");
  const [selectedInvestorType, setSelectedInvestorType] = useState("");

  useEffect(() => {
    const loadContent = async () => {
      // Check if user has already made selections
      const existingRegion = sessionStorage.getItem("consentRegion");
      const existingInvestor = sessionStorage.getItem("consentInvestor");

      if (existingRegion && existingInvestor) {
        setSelectedRegion(existingRegion);
        setSelectedInvestorType(existingInvestor);
      } else {
        // Set default values if nothing is stored
        setSelectedRegion("");
        setSelectedInvestorType("");
      }

      try {
        const hasSubdomainProd = window.location.hostname === "www.fineqia.com";
        const contentItems = await fetch(
          `${hasSubdomainProd ? `https://www.fineqia.com/api/` : process.env.NEXT_PUBLIC_API_URL}loader?needs=productsConsent`
        );
        const content = await contentItems.json();
        setContent(content.data[0].fields);
        localStorage.setItem("consent-legal", content.data[0].fields.productsLegalNotice);
      } catch (error) {
        console.error("Error loading consent content:", error);
      }
    };

    if (show) {
      loadContent();
    }
  }, [show]);

  async function submit(e) {
    e.preventDefault();

    const region = selectedRegion;
    const investor = selectedInvestorType;

    // Validate that both fields are selected
    if (!region || !investor) {
      setExtra("Please select both domicile/region and investor type");
      return;
    }

    // Clear any previous error messages
    setExtra("");

    const uri = regionToURI(region);
    setUri(uri);
    setRegion(region);
    setInvestor(investor);
    setFlag(uri);

    // Set consent as agreed
    sessionStorage.setItem("consentAgreed", "yes");
    sessionStorage.setItem("consentRegion", region);
    sessionStorage.setItem("consentInvestor", investor);

    setLoading(true);

    // Small delay to show loading state
    await new Promise(resolve => setTimeout(resolve, 500));

    // Hide the modal
    setShow(false);
    document.body.classList.remove("has-modal-open");

    const blockedRegions = [
      "United Kingdom",
      "Other Country",
      "United States",
      "Canada",
      "European Union",
      "Liechtenstein",
      "Sweden",
      "Spain",
      "Slovenia",
      "Slovakia",
      "Portugal",
      "Poland",
      "Greece",
      "Finland",
      "Estland",
    ];

    const shouldRedirectToContacts = blockedRegions.includes(region);

    if (shouldRedirectToContacts) {
      window.location.href = `/${uri}`;
      return;
    }

    const currentPath = window.location.pathname;
    const isProductPage = currentPath.includes(`/products/`);

    if (currentPath.split("/").length > 2) {
      window.location.href = isProductPage
        ? `/${uri}`
        : `/${uri}`;
    } else {
      window.location.href = `/${uri}`;
    }
  }

  // Don't render if not visible
  if (!show) return null;

  return (
    <div className={`modal fade ${show ? "show-me" : ""}`} id="modalId" tabIndex="-1" role="dialog">
      <div className="modal-dialog modal-dialog-centered" role="document">
        {loading ? (
          <div className="modal-content">
            <div className="modal-header">
              <div>
                <h3>Please wait...</h3>
                <p>
                  Loading products, services and content based on your selected domicile/region and
                  investor type.
                </p>
              </div>
            </div>
            <div className="modal-body d-flex justify-content-center">
              <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="modal-content">
            <div className="modal-header">
              <div>
                <h3>Consent Preferences</h3>
                <p style={{ marginBottom: 0 }}>{content?.consentDescription}</p>
                {extra && (
                  <small style={{ color: "#f16f47", marginTop: "15px", display: "block" }}>
                    {extra}
                  </small>
                )}
              </div>
            </div>
            <div className="modal-body tab-content py-4">
              <form className="tab-pane fade show active" autoComplete="off" onSubmit={submit}>
                <div className="mb-3">
                  <label className="form-label">Domicile or Region *</label>
                  <div className="input-group">
                    <select
                      className="form-select"
                      id="region"
                      value={selectedRegion}
                      onChange={(e) => setSelectedRegion(e.target.value)}
                      required
                    >
                      <option value="" disabled>
                        Select your country/region
                      </option>
                      {content &&
                        content.countryOrRegion.map((item, index) => {
                          const name = item.fields?.regionOrCountryName;
                          return (
                            name && (
                              <option key={index} value={name}>
                                {name}
                              </option>
                            )
                          );
                        })}
                    </select>
                    <small className="form-text text-muted">
                      Note: Please select the option &quot;Other Country&quot; if your country is not listed.
                    </small>

                  </div>
                </div>

                <div className="mb-5">
                  <label className="form-label">Investor Type *</label>
                  <div className="input-group">
                    <select
                      className="form-select"
                      id="investor_type"
                      value={selectedInvestorType}
                      onChange={(e) => setSelectedInvestorType(e.target.value)}
                      required
                    >
                      <option value="" disabled>
                        Select your investor type
                      </option>
                      {content &&
                        content.investorType.map((item, index) => (
                          <option key={index} value={item.fields.userType}>
                            {item.fields.userType}
                          </option>
                        ))}
                    </select>
                  </div>
                </div>

                <button
                  className="btn btn-primary d-block w-100 mb-3"
                  style={{ background: "#a1bfbe", borderColor: "#a1bfbe" }}
                  type="submit"
                  disabled={!selectedRegion || !selectedInvestorType}
                >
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

import { useState } from "react";
import PieChart from "./PieChart";
const values = [35, 12, 8.8, 8.8, 8.6, 7.7, 6.9, 6.9, 4.4];
const lables = ["BTC", "ETH", "DOT", "LINK", "ADA", "SOL", "NEAR", "UNI", "Other"]
const colors = ["#acf0cb", "#c1f5d8", "#d1fde5", "#d9f9e8", "#defdec", "#effef6", "#e5e7e6", "#c9c9c9", "#eeeeee"]; // Custom color
const DropdownAMC = () => {
    const [isOpen, setIsOpen] = useState(false);

    const handleToggle = () => setIsOpen((prev) => !prev);

    const content = ["Detail 1 about the topic", "Detail 2 about the topic", "Detail 3 about the topic"];

    return (
        <div className="relative w-64 margin-b p-4 border">
            <div
                onClick={handleToggle}
                className="cursor-pointer bg-gray-100 flex hover:bg-gray-200 transition"
            >
                <h2 className="font-semibold text-gray-800 font-e">
                    SerMont: Digital Asset Blockchain Infrastructure (DABI)
                </h2>

                <span className="float-right">{isOpen ? "▲" : "▼"}</span>
            </div>
            {isOpen && (
                <div className="absolute left-0 w-full  bg-white">
                    <div className="flex gap-5">
                        <div className="flex-1">
                            <div className="mt-4 text-sm text-gray-700  cursor-pointer"
                            >
                                <h6>Fineqia as an Investment Advisor:</h6>
                                <p6>
                                    Fineqia Ltd. advises SerMont about the portfolio composition and assists SerMont in promoting the product.
                                </p6>
                            </div>
                            <div className="mt-4 text-sm text-gray-700  cursor-pointer">
                                <h6>SerMont as an Issuer:</h6>
                                <p6>
                                    As the issuer, SerMont creates and sells DABI. With Issuance.Swiss AG, they are responsible for establishing the certificate, performing portfolio rebalancing, and providing liquidity and pricing.
                                </p6>
                                <br />
                                <div className="pie-Container">
                                    <PieChart values={values} colors={colors} labels={lables} />
                                </div>
                            </div>
                        </div>
                        <div className="flex-1 ">
                            <div>
                                <h1 className="amc-title">Product details</h1>
                                <div className="flex justifly-between bg-gray">
                                    <span>ISIN:</span>
                                    <span>CH1273631627</span>
                                </div>
                                <div className="flex justifly-between bg-white-amc">
                                    <span>Currency:</span>
                                    <span>USD</span>
                                </div>
                                <div className="flex justifly-between bg-gray">
                                    <span>Asset Class</span>
                                    <span>Crypto Tokens</span>
                                </div>
                                <div className="flex justifly-between bg-white-amc">
                                    <span>Issuer</span>
                                    <span>issuance.swiss AG</span>
                                </div>
                                <div className="flex justifly-between bg-gray">
                                    <span>Type</span>
                                    <span>Basket</span>
                                </div>
                                <div className="flex justifly-between bg-white-amc">
                                    <span>Geographical Focus:</span>
                                    <span>Global</span>
                                </div>
                                <div className="flex justifly-between bg-gray">
                                    <span>Management Style</span>
                                    <span>Active</span>
                                </div>
                                <div className="flex justifly-between bg-white-amc">
                                    <span>Index:</span>
                                    <span>Not Applicable</span>
                                </div>
                                <div className="flex justifly-between bg-gray">
                                    <span>Inception Date</span>
                                    <span>17th of August 2023</span>
                                </div>
                                <div className="flex justifly-between bg-white-amc">
                                    <span>#Constituents:</span>
                                    <span>13</span>
                                </div>
                            </div>
                            <div>
                                <h1 className="amc-title">Service Providers</h1>
                                <div className="flex justifly-between bg-gray">
                                    <span>Custody:</span>
                                    <span>Bank Frick & Co</span>
                                </div>
                                <div className="flex justifly-between bg-white-amc">
                                    <span>Portfolio Manager:</span>
                                    <span>SerMont AM SA</span>
                                </div>
                                <div className="flex justifly-between bg-gray">
                                    <span>Investment Advisor</span>
                                    <span>Fineqia Ltd</span>
                                </div>
                                <div className="flex justifly-between bg-white-amc">
                                    <span>Authorized Participant</span>
                                    <span>SIX SIX AG</span>
                                </div>
                                <div className="flex justifly-between bg-gray">
                                    <span>Collateral Agent</span>
                                    <span>Landmark Trust Switzerland AG</span>
                                </div>
                                <div className="flex justifly-between bg-white-amc">
                                    <span>Administrator:</span>
                                    <span>Apex Corporate Services (Schweiz) GmbH</span>
                                </div>


                            </div>



                        </div>
                    </div>



                </div>
            )}
        </div>
    );
};

export default DropdownAMC;









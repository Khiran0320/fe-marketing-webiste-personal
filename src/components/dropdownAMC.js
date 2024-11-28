import { useState } from "react";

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
                        <div className="margin-top">
                            To know more about this product, click here.
                        </div>

                        <div className="margin-top">
                        Disclaimer:
                        </div>
                    </div>




                </div>
            )}
        </div>
    );
};

export default DropdownAMC;

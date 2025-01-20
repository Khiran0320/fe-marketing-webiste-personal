import React, { useState } from "react";

const FAQDropdown = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="faq-item accordion-item ">
            <button
                className="faq-question accordion-item "
                onClick={() => setIsOpen(!isOpen)}
            >
                <h6 className="trade_info">{question}</h6>
                <span className="faq-toggle">{isOpen ? "-" : "+"}</span>
            </button>
            <div className={`faq-answer accordion-item border-none ${isOpen ? "open" : ""}`}>
                <div className="grid-container accordion-item border-none">
                    {answer.map((e, index) => (
                        <div key={index} className="grid-item">
                            <h6 className="label">{e.title}</h6>
                            <p className="value">{e.value}</p>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
};

const FAQSection = ({ productData }) => {


    return (
        <div className="faq-section">
            {productData.tradingInformation.data?.map((faq, index) => (
                <FAQDropdown key={index} question={faq.label} answer={faq.values} />
            ))}
        </div>
    );
};

export default FAQSection;

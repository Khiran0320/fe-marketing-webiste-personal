import React, { useState } from "react";

const FAQDropdown = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="faq-item">
            <button
                className="faq-question"
                onClick={() => setIsOpen(!isOpen)}
            >
                <span>{question}</span>
                <span className="faq-toggle">{isOpen ? "-" : "+"}</span>
            </button>
            <div className={`faq-answer ${isOpen ? "open" : ""}`}>
                <div className="grid-container">
                    {answer.map((e, index) => (
                        <div key={index} className="grid-item">
                            <div className="label">{e.title}</div>
                            <div className="value">{e.value}</div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
};

const FAQSection = ({ productData }) => {
    console.log()
    const faqData = [
        {
            question: "Deutsche Börse EUR", answer: [
                { label: "Exchange Ticker", value: "EBTC" },
                { label: "ISIN", value: "NL000A28M8D2" },
                { label: "Exchange Ticker", value: "EBTC" },
                { label: "ISIN", value: "NL000A28M8D2" },
                { label: "Exchange Ticker", value: "EBTC" },
                { label: "ISIN", value: "NL000A28M8D2" },
                { label: "Exchange Ticker", value: "EBTC" },
                { label: "ISIN", value: "NL000A28M8D2" },
                { label: "Exchange Ticker", value: "EBTC" },
                { label: "ISIN", value: "NL000A28M8D2" },
                { label: "Exchange Ticker", value: "EBTC" },
                { label: "ISIN", value: "NL000A28M8D2" },
                { label: "ISIN", value: "NL000A28M8D2" },
                { label: "Exchange Ticker", value: "EBTC" },
                { label: "ISIN", value: "NL000A28M8D2" },
                { label: "Exchange Ticker", value: "EBTC" },
                { label: "ISIN", value: "NL000A28M8D2" },
            ],
        },
        {
            question: "Deutsche Börse EUR", answer: [
                { label: "Exchange Ticker", value: "EBTC" },
                { label: "ISIN", value: "NL000A28M8D2" },
                { label: "Exchange Ticker", value: "EBTC" },
                { label: "ISIN", value: "NL000A28M8D2" },
                { label: "Exchange Ticker", value: "EBTC" },
                { label: "ISIN", value: "NL000A28M8D2" },
                { label: "Exchange Ticker", value: "EBTC" },
                { label: "ISIN", value: "NL000A28M8D2" },
                { label: "Exchange Ticker", value: "EBTC" },
                { label: "ISIN", value: "NL000A28M8D2" },
                { label: "Exchange Ticker", value: "EBTC" },
                { label: "ISIN", value: "NL000A28M8D2" },
                { label: "ISIN", value: "NL000A28M8D2" },
                { label: "Exchange Ticker", value: "EBTC" },
                { label: "ISIN", value: "NL000A28M8D2" },
                { label: "Exchange Ticker", value: "EBTC" },
                { label: "ISIN", value: "NL000A28M8D2" },
            ],
        },
        {
            question: "Deutsche Börse EUR", answer: [
                { label: "Exchange Ticker", value: "EBTC" },
                { label: "ISIN", value: "NL000A28M8D2" },
                { label: "Exchange Ticker", value: "EBTC" },
                { label: "ISIN", value: "NL000A28M8D2" },
                { label: "Exchange Ticker", value: "EBTC" },
                { label: "ISIN", value: "NL000A28M8D2" },
                { label: "Exchange Ticker", value: "EBTC" },
                { label: "ISIN", value: "NL000A28M8D2" },
                { label: "Exchange Ticker", value: "EBTC" },
                { label: "ISIN", value: "NL000A28M8D2" },
                { label: "Exchange Ticker", value: "EBTC" },
                { label: "ISIN", value: "NL000A28M8D2" },
                { label: "ISIN", value: "NL000A28M8D2" },
                { label: "Exchange Ticker", value: "EBTC" },
                { label: "ISIN", value: "NL000A28M8D2" },
                { label: "Exchange Ticker", value: "EBTC" },
                { label: "ISIN", value: "NL000A28M8D2" },
            ],
        },
    ];

    return (
        <div className="faq-section">
            {productData.tradingInformation.data?.map((faq, index) => (
                <FAQDropdown key={index} question={faq.label} answer={faq.values} />
            ))}
        </div>
    );
};

export default FAQSection;

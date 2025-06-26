import React, { useState } from "react";

const faqData = [
  {
    label: "Wiener Börse",
    values: [
      { title: "Exchange Ticker", value: "YADA" },
      { title: "ISIN", value: "LI1418648106" },
      { title: "Bloomberg", value: "YADA:AV" },
      { title: "Trading Currency", value: "EUR" },
      { title: "WKN", value: "A4A6CR" },
      { title: "Trading Date", value: "24 January 2025" }
    ]
  },
  {
    label: "Börse Stuttgart",
    values: [
      { title: "Exchange Ticker", value: "YADA" },
      { title: "ISIN", value: "LI1418648106" },
      { title: "Bloomberg", value: "" },
      { title: "Trading Currency", value: "EUR" },
      { title: "WKN", value: "A4A6CR" },
      { title: "Trading Date", value: "10 March 2025" }
    ]
    
  }
];

const FAQAccordion = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="faq-container">
      {faqData.map((exchange, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div className="faq-item accordion-item" key={idx}>
            <button
              className="faq-question accordion-item"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
            >
              <h6 className="trade_info">{exchange.label}</h6>
              <span className="faq-toggle">{isOpen ? "-" : "+"}</span>
            </button>
            <div className={`faq-answer accordion-item border-none ${isOpen ? "open" : ""}`}>
              <div className="grid-container accordion-item border-none">
                {exchange.values.map((item, i) => (
                  <div key={i} className="grid-item">
                    <h6 className="label">{item.title}</h6>
                    <p className="value">{item.value || "-"}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default FAQAccordion;

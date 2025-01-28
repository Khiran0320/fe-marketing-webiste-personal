/* eslint-disable @next/next/no-img-element */

export default function Awards({ content }) {
  let items = content ? content.data.items : [];
  items = items.map((item) => item.fields).sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <section className="awards-container">
      <div className="awards-content">
        <h2 className="awards-title">Our Partners</h2>
        <div className="partners-wrapper">
          {items &&
            items.map((item, index) => (
              <div key={index} className="partner-card">
                <img
                  className="partner-logo"
                  src={`https://${item.partnerLogo.fields.file.url}`}
                  alt="partner"
                />
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}

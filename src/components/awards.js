/* eslint-disable @next/next/no-img-element */
export default function Awards({ content }) {
  let items = content ? content.data.items : [];
  items = items.map((item) => item.fields).sort((a, b) => a.sortOrder - b.sortOrder);
  console.log(items);
  return (
    <section className="container mb-5 pb-2 pb-md-4 pb-lg-5">
      <div className="row gy-4 py-xl-2">
        <div className="col-lg-8 offset-lg-1 mx-auto col-md-8">
          <h2 className="mb-0 mb-5 text-center">Our Partners</h2>
          <div className="pt-5 row partner-wrapper">
            {items &&
              items.map((item, index) => {
                return (
                  <div key={index} className="partner-image">
                    <img src={`https://${item.partnerLogo.fields.file.url}`} alt="partner" />
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </section>
  );
}

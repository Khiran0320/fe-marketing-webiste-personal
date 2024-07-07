import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { fetchContent } from "@lib/contenful";

export default function Faq({ content }) {
  return (
    <Layout darkModeFooter={true} className="position-relative">
      <div className="position-relative pt-5">
        <div className="container position-relative pt-5 px-3">
          <Breadcrumb />
          <h1 className="pb-3 pb-lg-4">FAQ</h1>
          <div className="mb-5">
            <div className="accordion" id="accordionDefault">
              {content &&
                Object.entries(content).map(([category, items], index) => (
                  <div key={index} className="mb-5">
                    <h4>{category}</h4>
                    {items.map((j, i) => (
                      <div className="accordion-item" key={i}>
                        <h3
                          className="accordion-header"
                          id={`heading${category}-${i}`}
                        >
                          <button
                            className="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target={`#collapse${category}-${i}`}
                            aria-expanded="false"
                            aria-controls={`collapse${category}-${i}`}
                          >
                            {j.question}
                          </button>
                        </h3>
                        <div
                          className="accordion-collapse collapse"
                          id={`collapse${category}-${i}`}
                          aria-labelledby={`heading${category}-${i}`}
                          data-bs-parent="#accordionDefault"
                        >
                          <div className="accordion-body">{j.answer}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

const groupBy = (xs, key) => {
  return xs.reduce((rv, x) => {
    (rv[x[key]] = rv[x[key]] || []).push(x);
    return rv;
  }, {});
};

export const getStaticProps = async () => {
  const response = await fetchContent({
    components: ["faQs"],
  });

  const getContent = (type) => response.find((item) => item.type === type);
  let content = getContent("faQs")?.data?.items || [];

  content = content.map((d) => d.fields).map((d) => ({
    category: d.faqCategory?.[0] || "",
    question: d.faq || "",
    answer: d.faqAnswer?.content?.[0]?.content?.[0]?.value || "",
    sortOrder: d.sortOrder || 0,
  }));

  content = groupBy(content, "category");
  content = Object.fromEntries(
    Object.entries(content).sort((a, b) => a[0].localeCompare(b[0]))
  );
  Object.entries(content).forEach(([key, value]) => {
    content[key] = value.sort((a, b) => a.sortOrder - b.sortOrder);
  });

  return {
    props: { content },
    revalidate: 300,
  };
};

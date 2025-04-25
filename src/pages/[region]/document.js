import Layout from "@components/layout";
import Breadcrumb from "@fragments/breadcrumb";
import { getRegions } from "@utils/regions";
import { fetchContent } from "@lib/contenful";

export default function Press({ documents, socialContent }) {
  const getContent = (type) => [socialContent].find((item) => item.type === type);


  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
  };

  // PDF icon as inline SVG
  const PdfIcon = ({ fileUrl, fileName }) => (
    <a
      href={fileUrl}
      download={fileName || "document.pdf"}
      className="pdf-download-link"
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="pdf-icon">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
        <polyline points="14 2 14 8 20 8"></polyline>
        <path d="M9 13h6"></path>
        <path d="M9 17h6"></path>
        <path d="M9 9h1"></path>
      </svg>
    </a>
  );

  // File icon as inline SVG
  const FileIcon = ({ fileUrl, fileName }) => (
    <a
      href={fileUrl}
      download={fileName || "document"}
      className="file-download-link"
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="file-icon">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
        <polyline points="14 2 14 8 20 8"></polyline>
      </svg>
    </a>
  );

  // Filter documents to only include those with a description field
  // Then sort by upload date (or updated date as fallback)
  const filteredAndSortedDocuments = documents?.data.items
    .filter(doc => doc.fields?.description) // Only include docs with description field
    .sort((a, b) => {
      const dateA = a.fields?.uploadDate
        ? new Date(a.fields.uploadDate)
        : new Date(a.sys.updatedAt);
      const dateB = b.fields?.uploadDate
        ? new Date(b.fields.uploadDate)
        : new Date(b.sys.updatedAt);
      return dateB - dateA; // Sort descending (newest first)
    });

  return (
    <Layout darkModeFooter={true} socials={getContent("socialMedia")}>
      <div className="position-relative pt-5 header-logo-zindex">
        <div className="position-absolute top-0 bottom-0 start-0 w-100 bg-position-bottom-center bg-size-cover bg-repeat-0" style={{ opacity: "0.2", filter: "grayscale(1)", backgroundImage: "url(assets/img/Fineqia_Abstract_Widescreen_33.png)" }}>
          <div className="d-lg-none" style={{ height: "960px" }}></div>
          <div className="d-none d-lg-block" style={{ height: "768px" }}></div>
        </div>
        <div className="container position-relative pt-5 px-3">
          <Breadcrumb />
          <div className="row align-items-end gy-3 mb-4 pb-lg-3 pb-1">
            <div className="col-lg-4 col-md-4">
              <h1 className="mb-2 mb-md-0">Documents</h1>
            </div>
          </div>

          <section className="container mb-5 pb-2 py-mg-4">
            <div className="row">
              <p className="text-end">CNQ:FNQ</p>
              {/*       */}

              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Description</th>
                      {/* <th>Date</th> */}
                      <th>Format</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAndSortedDocuments && filteredAndSortedDocuments.map((doc, index) => {
                      const docDate = doc.fields?.uploadDate
                        ? doc.fields.uploadDate
                        : doc.sys.updatedAt;

                      const formattedDate = formatDate(docDate);

                      const fileType = doc.fields?.documentData?.fields?.file?.contentType || 'application/pdf';
                      const fileUrl = doc.fields?.documentData?.fields?.file?.url
                        ? `https:${doc.fields.documentData.fields.file.url}`
                        : null;
                      const fileName = doc.fields?.documentData?.fields?.file?.fileName || 'document.pdf';

                      return (
                        <tr key={doc.sys.id}>
                          <td>{doc.fields.description}</td>
                          {/* <td>{formattedDate}</td> */}
                          <td>
                            {fileUrl ? (
                              fileType === 'application/pdf' ? (
                                <PdfIcon fileUrl={fileUrl} fileName={fileName} />
                              ) : (
                                <FileIcon fileUrl={fileUrl} fileName={fileName} />
                              )
                            ) : (
                              <span>No file</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <div className="paragraph_docs">
            The Base Prospectus dated 22 March 2024 for the Fineqia FTSE Cardano Yield ETN (ISIN: DE000A3G4JZ5) is no longer valid as of 22 March 2025. In accordance with Article 23(1) of the Prospectus Regulation, there is no obligation to supplement this prospectus after its expiration date.
            This page remains accessible solely for regulatory archival purposes. No public offer of securities is being made based on the expired prospectus.
          </div>
        </div>
      </div>
    </Layout>
  );
}

export const getStaticProps = async () => {
  const content = await fetchContent({
    components: ["documentation", "socialMedia"],
  });

  const getContent = (type) => content.find((item) => item.type === type);
  const documents = getContent("documentation");
  const socialContent = getContent("socialMedia");

  return {
    props: { documents, socialContent },
    revalidate: 300,
  };
};

export async function getStaticPaths() {
  const regions = getRegions();
  let pathsWithRegions = regions.map((region) => ({ params: { region: region } })).flat();
  const paths = pathsWithRegions;
  return {
    paths,
    fallback: false,
  };
}


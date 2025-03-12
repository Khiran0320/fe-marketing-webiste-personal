import Layout from "@components/layout";
import { getRegions } from "@utils/regions";
import { fetchContent } from "@lib/contenful";

export default function contactFormPage({ content, socialContent }) {
    const getContent = (type) => [socialContent].find((item) => item.type === type);

    return (
        <Layout darkModeFooter={true} socials={getContent("socialMedia")}>
            <div className="position-relative pt-5">
                <div className="container position-relative  pt-5 px-3">
                    <h4 className="mt-10">Get in touch to know more</h4>
                    <div className="flex gap-20 mt-20">
                        <div className="container-contact-info ">
                            <div className="content-contact-info">
                                <h2 className="title-contact-info">
                                    Please fill out the form, or send us a message to one of our addresses listed below.
                                </h2>
                                <div className="info-contact-info">
                                    <p className="label-contact-info">General inquiries:</p>
                                    <p className="email-contact-info">info@fineqia.com</p>
                                    <p className="label-contact-info">ETN inquiries:</p>
                                    <p className="email-contact-info">etn@fineqia.com</p>
                                    <p className="label-contact-info">PR inquiries:</p>
                                    <p className="email-contact-info">pr@fineqia.com</p>
                                </div>
                            </div>
                        </div>
                        <div className="flex-1">
                            <div className="form-container-consent">
                                <form className="contact-form-consent">
                                    <label>
                                        Country/Region*
                                        <input type="text" name="country" required />
                                    </label>
                                    <label>
                                        Investor Type*
                                        <input type="text" name="investorType" required />
                                    </label>
                                    <label>
                                        First Name*
                                        <input type="text" name="firstName" required />
                                    </label>
                                    <label>
                                        Last Name*
                                        <input type="text" name="lastName" required />
                                    </label>
                                    <label>
                                        Work Email*
                                        <input type="email" name="email" required />
                                    </label>
                                    <label>
                                        Work Phone Number
                                        <input type="tel" name="phone" />
                                    </label>
                                    <label>
                                        Company
                                        <input type="text" name="company" />
                                    </label>
                                    <label>
                                        Job Title
                                        <input type="text" name="jobTitle" />
                                    </label>
                                    <label>
                                        Message
                                        <textarea name="message" rows="4"></textarea>
                                    </label>
                                    <div className="div_data">
                                        <button className="button-orange" type="submit">Submit</button>
                                    </div>
                                </form>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}

export const getStaticProps = async () => {
    const response = await fetchContent({
        components: ["contact", "socialMedia"],
    });

    const getContent = (type) => response.find((item) => item.type === type);
    const content = getContent("contact");
    const socialContent = getContent("socialMedia");

    return {
        props: { content, socialContent },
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

import Layout from "@components/layout";
import { getRegions } from "@utils/regions";
import { fetchContent } from "@lib/contenful";
import { useState } from "react";

export default function ContactFormPage({ content, socialContent }) {
    const [message, setMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showModal, setShowModal] = useState(false);

    const getContent = (type) => [socialContent].find((item) => item.type === type);

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const form = e.target;
        const formData = {
            country: form.country.value,
            investorType: form.investorType.value,
            firstName: form.firstName.value,
            lastName: form.lastName.value,
            email: form.email.value,
            phone: form.phone.value,
            company: form.company.value,
            jobTitle: form.jobTitle.value,
            message: form.message.value
        };
        console.log(formData);

        try {
            const response = await fetch("/api/send-email", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                localStorage.setItem("isRegistered", "true");
                setMessage("Details submitted successfully!");
                form.reset();
                setShowModal(true);
            } else {
                const errorData = await response.json();
                setMessage(`Failed to submit details: ${errorData.message || 'Unknown error'}`);
                setShowModal(true);
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            setMessage("An error occurred. Please try again later.");
            setShowModal(true);
        } finally {
            setIsSubmitting(false);
        }
    };

    const closeModal = () => {
        setShowModal(false);
    };

    return (
        <Layout darkModeFooter={true} socials={getContent("socialMedia")}>
            <div className="position-relative pt-5 ">
                <div className="container position-relative pt-5 px-3">
                    <h4 className="mt-10">Get in touch to know more</h4>
                    <div className="flex gap-20 mt-20 flex-res-col ">
                        <div className="container-contact-info ">
                            <div className="content-contact-info light-modes card">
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
                        <div className="flex-1 ">
                            <div className="form-container-consent ">
                                <form className="contact-form-consent light-modes card" onSubmit={handleFormSubmit}>
                                    <p>
                                        Country/Region*
                                        <input type="text" name="country" required />
                                    </p>
                                    <p>
                                        Investor Type*
                                        <input type="text" name="investorType" required />
                                    </p>
                                    <p>
                                        First Name*
                                        <input type="text" name="firstName" required />
                                    </p>
                                    <p>
                                        Last Name*
                                        <input type="text" name="lastName" required />
                                    </p>
                                    <p>
                                        Work Email*
                                        <input type="email" name="email" required />
                                    </p>
                                    <p>
                                        Work Phone Number
                                        <input type="tel" name="phone" />
                                    </p>
                                    <p>
                                        Company
                                        <input type="text" name="company" />
                                    </p>
                                    <p>
                                        Job Title
                                        <input type="text" name="jobTitle" />
                                    </p>
                                    <p>
                                        Message
                                        <textarea name="message" rows="4"></textarea>
                                    </p>
                                    <div className="div_data">
                                        <button
                                            className="button-orange"
                                            type="submit"
                                            disabled={isSubmitting}
                                        >
                                            <span className="p">{isSubmitting ? "Submitting..." : "Submit"}</span>
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {showModal && (
                <div className="modal-overlay">
                    <div className="modal-container">
                        <div className="modal-content">
                            <p>{message}</p>
                            <button className="button-orange" onClick={closeModal}>Close</button>
                        </div>
                    </div>
                </div>
            )}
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
import Head from "next/head";
import { useEffect, useState } from "react";
import Conesnt from "./consent";
import Footer from "./footer";
import Header from "./header";
import { consentAtom } from "@utils/atom";
import { useAtom } from "jotai";
import SocialMedia from "./social";

import "../styles/Hero.module.css"
import FormModal from "./FormModal";
export default function Layout({
  children,
  title = "Fineqia",
  darkModeFooter = false,
  page,
  socials,
  social = true,
}) {
  const [data, setData] = useState(null);
  const [show, setShow] = useAtom(consentAtom);
  const [showModal, setShowModal] = useState(false);
  const [message, setMessage] = useState("");


  useEffect(() => {
    const loadData = async () => {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}loader?needs=cookies`
      );
      const content = await response.json();
      setData(content.data);
    };

    loadData();

    // Check if the user is already registered
    const isRegistered = localStorage.getItem("isRegistered");
    if (!isRegistered) {
      setShowModal(true);
    }
  }, [setShow, show]);

  const handleFormSubmit = async (formData) => {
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
        setShowModal(false);
      } else {
        const errorData = await response.json();
        setMessage(`Failed to submit details`);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("An error occurred. Please try again later.");
    }
  };


  return (
    <>
      <Head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <title>{title}</title>
      </Head>
      <Header />
      {/* <FormModal
        message={message}
        isVisible={showModal}
        onSubmit={handleFormSubmit}
        onClose={() => setShowModal(false)}
      /> */}
      {children}
      {social && <SocialMedia content={socials} />}
      <Footer page={data} darkMode={darkModeFooter} />
      <Conesnt visible={show} />
    </>
  );
}


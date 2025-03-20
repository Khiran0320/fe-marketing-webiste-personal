import nodemailer from "nodemailer";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, message: `Method ${req.method} not allowed` });
  }

  try {

    const { 
      country, 
      investorType, 
      firstName, 
      lastName, 
      email, 
      phone, 
      company, 
      jobTitle, 
      message 
    } = req.body;




    const transporter = nodemailer.createTransport({
      service: "gmail",  
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Build email content
    const mailOptions = {
      from: process.env.SMTP_USER,
      to: process.env.ADMIN_EMAIL,
      subject: "New Contact Form Submission",
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Country/Region:</strong> ${country || "Not provided"}</p>
        <p><strong>Investor Type:</strong> ${investorType || "Not provided"}</p>
        <p><strong>First Name:</strong> ${firstName || "Not provided"}</p>
        <p><strong>Last Name:</strong> ${lastName || "Not provided"}</p>
        <p><strong>Email:</strong> ${email || "Not provided"}</p>
        <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
        <p><strong>Company:</strong> ${company || "Not provided"}</p>
        <p><strong>Job Title:</strong> ${jobTitle || "Not provided"}</p>
        <p><strong>Message:</strong> ${message || "Not provided"}</p>
      `,
    };


    const info = await transporter.sendMail(mailOptions);



    return res.status(200).json({ 
      success: true, 
      message: "Email sent successfully!",
      messageId: info.messageId
    });
  } catch (error) {
    console.error("Error in API route:", error);

    return res.status(500).json({ 
      success: false, 
      message: "Failed to send email", 
      error: error.message 
    });
  }
}
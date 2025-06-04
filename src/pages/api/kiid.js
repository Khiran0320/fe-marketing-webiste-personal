import fetch from "node-fetch";

export default async function handler(req, res) {
  try {
    const response = await fetch(
      "https://www.etfbook.com/apiv2/api/external/fineqia/documents/kiid/LI1408648106",
      {
        method: "GET",
        headers: {
          AuthToken: "X03VFUMuhRti.W]C@ePW",
        },
      }
    );

    if (!response.ok) {
      return res.status(response.status).json({ error: "Failed to fetch PDF" });
    }

    const contentType = response.headers.get("content-type");

    // Check if it's actually a PDF
    if (!contentType || !contentType.includes("pdf")) {
      const text = await response.text(); // maybe error or JSON
      console.error("Unexpected response:", text);
      return res
        .status(400)
        .json({ error: "Expected a PDF, got different content", content: text });
    }

    const buffer = await response.arrayBuffer();

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "inline; filename=kiid.pdf");
    res.send(Buffer.from(buffer));
  } catch (error) {
    console.error("Error fetching PDF:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}

export default async function handler(req, res) {
  const { isin } = req.query;

  if (!isin) {
    return res.status(400).json({ error: "Missing ISIN in query params" });
  }

  try {
    const response = await fetch(
      `https://www.etfbook.com/apiv2/api/external/fineqia/documents/factsheet/${isin}`,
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
    console.log("Content-Type:", contentType); // Debug log

    // More flexible content type checking
    if (!contentType || (!contentType.includes("pdf") && !contentType.includes("application/octet-stream"))) {
      const text = await response.text();
      console.error("Unexpected response:", text);
      return res
        .status(400)
        .json({ error: "Expected a PDF, got different content", content: text });
    }

    const buffer = await response.arrayBuffer();

    
    // Set proper headers for PDF viewing
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "inline; filename=factsheet.pdf");
    res.setHeader("Content-Length", buffer.byteLength);
    res.setHeader("Cache-Control", "public, max-age=3600"); // Cache for 1 hour

    res.send(Buffer.from(buffer));
  } catch (error) {
    console.error("Error fetching PDF:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}

export default async function handler(req, res) {
  const { isin, country } = req.query;

  if (!isin) {
    return res.status(400).json({ error: "Missing ISIN in query params" });
  }

  // Map countries to their URL suffixes
  const countryUrlMap = {
    'Italy': '/it',
    'France': '/fr', 
    'Germany': '/de',
    'Austria': '/de',
    'Liechtenstein': '/de' // Austria uses German version
  };

  // Get the URL suffix for the country, default to empty string
  const urlSuffix = country && countryUrlMap[country] ? countryUrlMap[country] : '';

  try {
    const response = await fetch(
      `https://www.etfbook.com/apiv2/api/external/fineqia/documents/kiid/${isin}/${urlSuffix}`,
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

    if (!contentType || !contentType.includes("pdf")) {
      const text = await response.text();
      console.error("Unexpected response:", text);
      return res
        .status(400)
        .json({ error: "Expected a PDF, got different content", content: text });
    }

    const buffer = await response.arrayBuffer();

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `inline; filename=kiid${urlSuffix}.pdf`);
    res.send(Buffer.from(buffer));
  } catch (error) {
    console.error("Error fetching PDF:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}
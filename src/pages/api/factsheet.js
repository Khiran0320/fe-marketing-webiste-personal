import fetch from "node-fetch";

export default async function handler(req, res) {
  const response = await fetch(
    "https://www.etfbook.com/apiv2/api/external/fineqia/documents/factsheet/LI1408648106",
    {
      method: "GET",
      headers: {
        'AuthToken': "X03VFUMuhRti.W]C@ePW",
      },
    }
  );

  if (!response.ok) {
    return res.status(response.status).json({ error: "Failed to fetch data" });
  }

  // Stream the PDF directly to the client
  res.setHeader("Content-Type", "application/pdf");
  response.body.pipe(res);
}

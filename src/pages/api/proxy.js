import fetch from "node-fetch";

export default async function handler(req, res) {
  const response = await fetch("https://www.etfbook.com/apiv2/api/external/fineqia/data", {
    method: "GET",
    headers: {
      'AuthToken': "X03VFUMuhRti.W]C@ePW",
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();
  res.status(200).json(data);
}

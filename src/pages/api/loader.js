// Next.js API route support: https://nextjs.org/docs/api-routes/introduction

import { fetchContent } from "@lib/contenful";

export default async function handler(req, res) {
  const contentNeeded = req.query.needs || "";
  const response = await fetchContent({
    components: [contentNeeded],
  });

  const getContent = (type) => response.find((item) => item.type === type);
  const content = getContent(contentNeeded);
  if (contentNeeded === "productsEtp") {
    content.data.items = content.data.items.map((item) => {
      const documentation = item.fields.productDocumentation;
      delete item.fields.productDocumentation;
      return { ...item, documentation };
    });
  }

  res.json({ data: content.data.items });
}

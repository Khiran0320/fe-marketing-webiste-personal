// Next.js API route support: https://nextjs.org/docs/api-routes/introduction

// cision news
import { fetchNews } from "@lib/cision";

export default async function handler(req, res) {
  const index = req.query.page || 0;
  const response = await fetchNews("https://investors.fineqia.com/api/newsfeed_releases/list.php", index);
  // map news items so we pull correct image assets as well
  const news = {
    items: response.data
      .map((item) => {
        return {
          ...item,
          images: item.release.assets ? item.release.assets[0].asset.filter((a) => a.$.type === "gallery") : null,
        };
      })
      .filter(Boolean),
    chunks: response.chunks,
  };

  res.json({ total: news.length, news });
}

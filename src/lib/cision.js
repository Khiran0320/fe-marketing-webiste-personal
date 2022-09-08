import * as xml2js from "xml2js";

const fetchNewsList = async (newsUrls) => {
  console.log(newsUrls);
  const res = await fetch("https://investors.fineqia.com/api/newsfeed_releases/list.php");
  const data = await res.text();
  const news = await xml2js.parseStringPromise(data);
  const latest = news.releases.release.slice(0, 10);

  return await Promise.all(
    latest.map(async (item) => {
      return await fetchNewsItem(newsUrls, item.id[0]);
    })
  );
};

const fetchNewsItem = async (newsUrls, id) => {
  const res = await fetch(`https://investors.fineqia.com/api/newsfeed_releases/get.php?id=${id}`);
  const data = await res.text();
  return await xml2js.parseStringPromise(data);
};

export async function fetchNews(newsUrls) {
  return await fetchNewsList(newsUrls);
}

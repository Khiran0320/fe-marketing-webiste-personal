import * as xml2js from "xml2js";

function* chunks(arr, n) {
  for (let i = 0; i < arr.length; i += n) {
    yield arr.slice(i, i + n);
  }
}

const fetchNewsList = async (newsUrls) => {
  try {
    const res = await fetch("https://investors.fineqia.com/api/newsfeed_releases/list.php");
    const data = await res.text();
    const news = await xml2js.parseStringPromise(data);
    const latest = news.releases.release;

    const newsItems = await Promise.all(
      latest.map(async (item) => {
        return await fetchNewsItem(item.id[0]);
      })
    );

    return newsItems.filter(Boolean);
  } catch (error) {
    return [];
  }
};

const fetchNewsItem = async (id) => {
  try {
    const res = await fetch(`https://investors.fineqia.com/api/newsfeed_releases/get.php?id=${id}`);
    const data = await res.text();
    const news = await xml2js.parseStringPromise(data);
    return news;
  } catch (error) {
    return {};
  }
};

const returnChunk = async (newsUrls, index) => {
  const list = await fetchNewsList(newsUrls);
  const chunked = [...chunks(list, 10)];
  return {
    chunks: chunked.length,
    data: chunked[index] || [],
  };
};

const fetchNews = async (newsUrls, index) => {
  return returnChunk(newsUrls, index);
};

const fetchAllNews = async (newsUrls, index) => {
  return await fetchNewsList(newsUrls);
};

export { fetchAllNews, fetchNews };

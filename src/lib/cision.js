import * as xml2js from "xml2js";

function* chunks(arr, n) {
  for (let i = 0; i < arr.length; i += n) {
    yield arr.slice(i, i + n);
  }
}

const fetchNewsList = async (newsUrls) => {
  const res = await fetch("https://investors.fineqia.com/api/newsfeed_releases/list.php");
  const data = await res.text();
  const news = await xml2js.parseStringPromise(data);
  const latest = news.releases.release;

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

export { fetchNews, fetchAllNews };

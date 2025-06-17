/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useEffect, useState } from "react";
import { blogPosts } from "../utils/blog.mock";
import markdownIt from "markdown-it";

const md = markdownIt({ html: true });
 
const truncate = (str = "", len) => (str.length > len ? str.slice(0, len) + "..." : str);

const BlogCard = ({ item, asset }) => (
  <article className="card border-0 shadow-sm overflow-hidden mb-4">
    <div className="row g-0">
      <div className="col-sm-5 d-flex align-items-center justify-content-center" style={{ minHeight: "15rem", backgroundImage: `url(https:${asset})`, backgroundSize: "cover", backgroundPosition: "center" }}></div>
      <div className="col-sm-7">
        <div className="card-body">
          <div className="d-flex align-items-center mb-3">
            <span className="fs-sm text-muted border-end pe-2 ">{new Date(item?.date).toDateString()}</span>
            <span className="ps-2 fs-sm" style={{ color: "#f99172" }}>
              {new URL(item?.link).hostname.replace("www.", "")}
            </span>
          </div>
          <h3 className="h5">{item?.heading}</h3>
          <div className="mb-1 paddig prose" dangerouslySetInnerHTML={{ __html: md.render(truncate(item?.content?.content[0]?.content[0]?.value, 142)) }}></div>
        </div>
      </div>
    </div>
    <Link href={item?.link} passHref>
      <a className="read-more-home d-flex justify-content-end fw-bold text-dark text-decoration-none me-3" rel="noreferrer">
        Read More
      </a>
    </Link>
  </article>
);

export default function BlogFragment({ content, images, news }) {
  const [items, setItems] = useState([]);
  const [assets, setAssets] = useState([]);

  useEffect(() => {
    const loadContent = async () => {
      const type = "press";
      const assetsData = images.data.items
        .map((i) => ({
          sortOrder: i.fields.sortOrder,
          asset: i.fields.image.fields.file.url,
        }))
        .sort((a, b) => a.sortOrder - b.sortOrder);

      setAssets(assetsData);

      try {
        const hasSubdomainProd = window.location.hostname === "www.fineqia.com";
        const response = await fetch(`${hasSubdomainProd ? `https://www.fineqia.com/api/` : process.env.NEXT_PUBLIC_API_URL}loader?needs=${type}`);
        const contentData = await response.json();

        const firstFiveItems = contentData.data
          .map((i) => i.fields)
          .sort((a, b) => new Date(b.date) - new Date(a.date))
          .slice(0, 6);

        setItems(firstFiveItems.length ? firstFiveItems : blogPosts);
      } catch (error) {
        console.error("Failed to load content:", error);
        setItems(blogPosts); // Fallback to mock data
      }
    };

    loadContent();
  }, [content, images, news]);

  return (
    <section className="container mb-5 py-lg-5">
      <h2 className="h1 mb-4 pb-1 text-center">Latest News</h2>
      {items.length > 0 && assets.length > 0 ? (
        <div className="row">
          <div className="col-lg-5 col-12 mb-lg-0 mb-4">
            <article className="card border-0 shadow-sm">
              <div className="position-relative" style={{ minHeight: "15rem" }}>
                <img src={`https:${assets[0]?.asset}`} className="card-img-top" alt="Image" style={{ height: "100%", objectFit: "cover" }} />
              </div>
              <div className="card-body pb-2">
                <div className="d-flex align-items-center justify-content-left mb-2">
                  <span className="fs-sm text-muted border-end pe-2">{new Date(items[0].date).toDateString()}</span>
                  <span className="ps-2 fs-sm" style={{ color: "#f99172" }}>
                    {new URL(items[0].link).hostname.replace("www.", "")}
                  </span>
                </div>
                <h3 className="h5 mb-0">{items[0].heading}</h3>
                <div className="mt-2 pb-1" dangerouslySetInnerHTML={{ __html: md.render(truncate(items[0].content.content[0].content[0].value, 200)) }}></div>
              </div>
              <Link href={items[0].link} passHref>
                <a className="read-more-home d-flex justify-content-end fw-bold text-dark text-decoration-none me-3" rel="noreferrer">
                  Read More
                </a>
              </Link>
            </article>
          </div>
          <div className="col">
            {items.slice(1, 3).map((item, index) => (
              <BlogCard key={item.link} item={item} asset={assets[index + 1]?.asset} />
            ))}
          </div>
        </div>
      ) : (
        <div>No news available.</div>
      )}
    </section>
  );
}

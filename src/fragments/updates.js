import { useEffect, useState } from "react";

export default function Updates() {
  const [data, setData] = useState(null);
  useEffect(() => {
    const loadData = async () => {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}loader?needs=latestUpdate`);
      const content = await response.json();
      setData(content.data[0]?.fields);
    };
    loadData().catch((e) => console.log(e));
  }, []);

  return data && data.link ? (
    <div>
      <a href={data?.link} target="_blank" rel="noreferrer">
        <div className="alert d-flex alert-dark" style={{ justifyContent: "center" }} role="alert">
          <i className="bx bx-bell lead me-3"></i>
          <div>{data?.text}</div>
        </div>
      </a>
    </div>
  ) : null;
}

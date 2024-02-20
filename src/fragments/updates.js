import { useEffect, useState } from "react";

export default function Updates({ show, func }) {
  const [data, setData] = useState(null);
  useEffect(() => {
    const loadData = async () => {
      const hasSubdomainProd = window.location.hostname === "www.fineqia.com";
      const response = await fetch(`${hasSubdomainProd ? `https://www.fineqia.com/api/` : process.env.NEXT_PUBLIC_API_URL}loader?needs=latestUpdate`);
      const content = await response.json();
      setData(content.data[0]?.fields);
    };
    loadData();
  }, [show]);

  return data && data.link ? (
    <div className="w-100">
      <div className="alert d-flex alert-dark" style={{ justifyContent: "center", marginBottom: "0", minHeight: "80px", alignItems: "center" }} role="alert">
        <a href={data?.link} target="_blank" rel="noreferrer" className="d-block d-flex text-center justify-content-center align-items-center">
          <i className="bx bx-bell lead me-3"></i>
          <div>{data?.text}</div>
        </a>
      </div>

      <i className="bx bx-x position-absolute lead me-3 dismiss" onClick={func}></i>
    </div>
  ) : null;
}

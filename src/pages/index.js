import { regionAtom } from "@utils/atom";
import { useAtom } from "jotai";
import { useRouter } from "next/router";
import { useEffect } from "react";

export default function Home({ content, page, news }) {
  const router = useRouter();
  const [region, setRegion] = useAtom(regionAtom);
  const query = router.query?.region || null;
  useEffect(() => {
    // check
    if (query === "ca") setRegion("Canada");
    if (query === "eu") setRegion("European Union");
    if (query === "uk") setRegion("United Kingdom");
    if (query === "us") setRegion("United States");
    if (query === "li") setRegion("Liechtenstein");
    if (query === "xx") setRegion("Rest of the World");
    // redirect
    if (query === null || query === "") {
      setRegion("Canada");
      router.push(`/ca`);
    } else {
      router.push(`/${query}`);
    }
  }, [query, router, setRegion]);
}

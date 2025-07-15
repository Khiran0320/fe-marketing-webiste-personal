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
    if (query === "xx") setRegion("Other Country");
    if (query === "se") setRegion("Sweden");
    if (query === "es") setRegion("Spain");
    if (query === "sl") setRegion("Slovenia");
    if (query === "sk") setRegion("Slovakia");
    if (query === "pt") setRegion("Portugal");
    if (query === "pl") setRegion("Poland");
    if (query === "no") setRegion("Norway");
    if (query === "nl") setRegion("Netherlands");
    if (query === "mt") setRegion("Malta");
    if (query === "lu") setRegion("Luxembourg");
    if (query === "it") setRegion("Italy");
    if (query === "ir") setRegion("Ireland");
    if (query === "gr") setRegion("Greece");
    if (query === "de") setRegion("Germany");
    if (query === "fr") setRegion("France");
    if (query === "fi") setRegion("Finland");
    if (query === "ee") setRegion("Estland");
    if (query === "dk") setRegion("Denmark");
    if (query === "cy") setRegion("Cyprus");
    if (query === "be") setRegion("Belgium");
    if (query === "at") setRegion("Austria");
    // redirect
    if (query === null || query === "") {
      // setRegion("Canada");
      router.push(`/en`);
    } else {
      router.push(`/${query}`);
    }
  }, [query, router, setRegion]);
}

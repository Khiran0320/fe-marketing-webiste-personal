import { regionAtom } from "@utils/atom";
import { useAtom } from "jotai";
import { useRouter } from "next/router";
import { useEffect } from "react";

export default function Region() {
  const router = useRouter();
  const [region, setRegion] = useAtom(regionAtom);
  const query = router.query?.region || null;

  useEffect(() => {
    if (query === "ca") setRegion("Canada");
    if (query === "eu") setRegion("European Union");
    if (query === "uk") setRegion("United Kingdom");
    router.push("/");
  }, []);
}

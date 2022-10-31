import { atom } from "jotai";
const consentAtom = atom(false);
const flagAtom = atom(null);
const regionAtom = atom(null);
const investorAtom = atom(null);
const consentExtraAtom = atom(null);
const excludeRegion = atom(null);
export { consentAtom, flagAtom, regionAtom, investorAtom, consentExtraAtom, excludeRegion };

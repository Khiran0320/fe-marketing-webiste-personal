import { atom } from "jotai";
const consentAtom = atom(false);
const flagAtom = atom("ca");
const regionAtom = atom("Canada");
const investorAtom = atom(null);
const consentExtraAtom = atom(null);
const excludeRegion = atom(null);
const uriAtion = atom(null);
export { consentAtom, flagAtom, regionAtom, investorAtom, consentExtraAtom, excludeRegion, uriAtion };

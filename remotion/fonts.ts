import { loadFont as loadBarlow } from "@remotion/google-fonts/BarlowCondensed";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

export const { fontFamily: condensed } = loadBarlow("normal", {
  weights: ["600", "700", "800", "900"],
  subsets: ["latin"],
});

export const { fontFamily: body } = loadInter("normal", {
  weights: ["400", "500", "600"],
  subsets: ["latin"],
});

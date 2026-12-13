export const COLORS = {
  black: "#0a0a0a",
  white: "#f5f5f5",
  gray200: "#c4c4c4",
  gray400: "#6b6b6b",
  gray600: "#2e2e2e",
  gray800: "#121212",
  cream: "#e8e0d4",
} as const;

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const DURATION = 30 * FPS;

export const PRODUCTS = [
  {
    title: "Cream TShirt Oversize",
    price: "25 €",
    image: "products/logo-tee-crema-fold.png",
  },
  {
    title: "Logo Tee Negro",
    price: "38 €",
    image: "products/logo-tee-negro-fold.png",
  },
  {
    title: "Hood's Château Tee",
    price: "48 €",
    image: "products/hoods-chateau-front.jpg",
  },
  {
    title: "Choco Chip CAP",
    price: "42 €",
    image: "products/gorra-desert-camo-front.png",
  },
] as const;

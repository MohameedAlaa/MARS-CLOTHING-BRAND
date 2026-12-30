export const LAYERS = [
  { id: "base", label: "Base layers", part: "Base" },
  { id: "mid", label: "Middle layers", part: "Middle" },
  { id: "outer", label: "Outer layers", part: "Outer" },
  { id: "bottoms", label: "Trousers and jeans", part: "Bottoms" },
  { id: "dress", label: "Dresses", part: "Dress" },
];

export const DEPARTMENTS = { men: "Men", women: "Women" };

export const MAX_PER_SIZE = 10; // the server refuses more in one line

export const CONTACT = {
  email: "contact@marsclothing.eg",
  phone: "+20 164 843 7645",
  phoneLink: "tel:+201648437645",
};

export const GOVERNORATES = [
  "Alexandria", "Aswan", "Asyut", "Beheira", "Beni Suef", "Cairo", "Dakahlia", "Damietta",
  "Faiyum", "Gharbia", "Giza", "Ismailia", "Kafr El Sheikh", "Luxor", "Matrouh", "Minya",
  "Monufia", "New Valley", "North Sinai", "Port Said", "Qalyubia", "Qena", "Red Sea",
  "Sharqia", "Sohag", "South Sinai", "Suez",
];

export const money = (pounds) => `EGP ${pounds.toLocaleString("en-US")}`;

export const day = (iso) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export const soldOut = (product) => product.variants.every((v) => v.stock === 0);

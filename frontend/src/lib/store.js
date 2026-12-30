/** The layers, from the skin out. `slot` marks the ones an outfit is built from. */
export const LAYERS = [
  { id: "base", name: "Base layers", slot: "Next to the skin" },
  { id: "mid", name: "Mid layers", slot: "In the middle" },
  { id: "outer", name: "Outer layers", slot: "On the outside" },
  { id: "bottoms", name: "Trousers", slot: "And below" },
  { id: "dress", name: "Dresses" },
];

export const DEPARTMENTS = { men: "Men", women: "Women" };

export const SIZES = ["S", "M", "L", "XL"];

export const STATUS = {
  placed: "Placed",
  shipped: "On its way",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

const pounds = new Intl.NumberFormat("en-EG");
export const price = (amount) => `EGP ${pounds.format(amount)}`;

const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });
export const date = (iso) => day.format(new Date(iso));

export const photoAlt = (product) => `${product.name}, ${product.color.toLowerCase()}`;

import data from "@/data/sizes.json";
import type { SizeRecord } from "./sizes";

const sizes = [...(data as SizeRecord[])].sort(
  (a, b) => a.display_order - b.display_order,
);

/** Price, colorway and launch date are identical on every row, so read them once. */
export const product = {
  name: sizes[0].product_name,
  colorway: sizes[0].colorway,
  price: sizes[0].price,
  launchDate: sizes[0].launch_date,
};

export const sortedSizes = sizes;

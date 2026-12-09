export type StockStatus = "in_stock" | "low_stock" | "sold_out";

export interface SizeRecord {
  sku: string;
  style_code: string;
  product_name: string;
  colorway: string;
  price: number;
  size_label: string;
  size_us_men: number;
  size_us_women: number;
  size_eu: string;
  display_order: number;
  in_stock: boolean;
  stock_quantity: number;
  stock_status: StockStatus;
  launch_date: string;
}

/** The one sold out size that offers a "Notify me" link (see the page plan). */
export const NOTIFY_SIZE_LABEL = "M 10 / W 11.5";

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

export function formatLaunch(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

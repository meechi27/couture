const dzdFormatter = new Intl.NumberFormat("fr-DZ", {
  style: "currency",
  currency: "DZD",
});

/** Formats a numeric price as Algerian Dinar (DZD) using `fr-DZ` conventions. */
export function formatPrice(price: number): string {
  return dzdFormatter.format(price);
}

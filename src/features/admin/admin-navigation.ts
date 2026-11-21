export interface AdminNavigationItem {
  label: string;
  href: string;
  icon: "grid" | "store" | "box";
}

export const adminNavigationItems: readonly AdminNavigationItem[] = [
  { label: "Overview", href: "/admin", icon: "grid" },
  { label: "Products", href: "/admin/products", icon: "box" },
  { label: "View store", href: "/products", icon: "store" },
];

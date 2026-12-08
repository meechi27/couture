export type AdminIconName = "grid" | "store" | "box" | "clipboard";

export interface AdminNavigationItem {
  label: string;
  href: string;
  icon: AdminIconName;
}

export const adminNavigationItems: readonly AdminNavigationItem[] = [
  { label: "Overview", href: "/admin", icon: "grid" },
  { label: "Products", href: "/admin/products", icon: "box" },
  { label: "Demands", href: "/admin/demands", icon: "clipboard" },
  { label: "View store", href: "/products", icon: "store" },
];

export function isAdminNavigationItemActive(
  pathname: string,
  href: string,
): boolean {
  return href === "/admin"
    ? pathname === "/admin"
    : pathname === href || pathname.startsWith(`${href}/`);
}

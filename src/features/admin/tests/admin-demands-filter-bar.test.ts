import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AdminDemandsFilterBar } from "@/features/admin/ui/admin-demands-filter-bar";

function renderFilterBar(): string {
  return renderToStaticMarkup(
    createElement(AdminDemandsFilterBar, {
      searchQuery: "",
      onSearchQueryChange: () => undefined,
      activeStatusFilter: "all",
      onActiveStatusFilterChange: () => undefined,
    }),
  );
}

describe("AdminDemandsFilterBar rendering", () => {
  it("renders the search field and every status filter", () => {
    const html = renderFilterBar();

    expect(html).toContain('aria-label="Demand filters"');
    expect(html).toContain("Search demands");
    expect(html).toContain('type="search"');
    expect(html).toContain('placeholder="Customer, product, or phone"');
    expect(html).toContain(">Status<");

    for (const label of [
      "All",
      "Pending",
      "Approved",
      "Rejected",
      "Completed",
    ]) {
      expect(html).toContain(`>${label}<`);
    }
  });

  it("marks only the All filter as pressed by default", () => {
    const html = renderFilterBar();

    expect(html.match(/aria-pressed="true"/g)).toHaveLength(1);
    expect(html.match(/aria-pressed="false"/g)).toHaveLength(4);
    expect(html).toMatch(/aria-pressed="true"[^>]*>All</);
  });

  it("gives the pressed filter a distinct style", () => {
    const html = renderFilterBar();

    expect(html).toMatch(/aria-pressed="true"[^>]*bg-neutral-900[^>]*>All</);
    expect(html.match(/bg-neutral-900/g)).toHaveLength(1);
  });
});

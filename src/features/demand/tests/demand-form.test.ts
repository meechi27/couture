import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { DemandField } from "@/features/demand/ui/demand-field";
import { DemandForm } from "@/features/demand/ui/demand-form";
import { DEMAND_SIZES } from "@/features/demand/lib/demand-sizes";

describe("DemandForm", () => {
  it("renders hidden productId and all expected form fields", () => {
    const html = renderToStaticMarkup(
      createElement(DemandForm, { productId: "prod-42" }),
    );

    expect(html).toContain('type="hidden" name="productId" value="prod-42"');
    expect(html).toContain('for="customerName"');
    expect(html).toContain('id="customerName"');
    expect(html).toContain('for="phone"');
    expect(html).toContain('id="phone"');
    expect(html).toContain("+213");
    expect(html).toContain('for="measurements"');
    expect(html).toContain('id="measurements"');
    expect(html).toContain('for="notes"');
    expect(html).toContain('id="notes"');
    expect(html).toContain("Submit Demand");

    for (const size of DEMAND_SIZES) {
      expect(html).toContain(`value="${size}"`);
    }
  });

  it("does not render field errors, form alert, or success dialog on initial render", () => {
    const html = renderToStaticMarkup(
      createElement(DemandForm, { productId: "prod-42" }),
    );

    expect(html).not.toContain('role="dialog"');
    expect(html).not.toContain('role="alert"');
    expect(html).not.toContain('aria-invalid="true"');
    expect(html).not.toContain("-error");
  });
});

describe("DemandField", () => {
  it("renders label, required indicator, child control, and error message", () => {
    const html = renderToStaticMarkup(
      createElement(
        DemandField,
        {
          id: "customerName",
          label: "Customer Name",
          required: true,
          error: "Customer name is required.",
        },
        createElement("input", {
          id: "customerName",
          name: "customerName",
        }),
      ),
    );

    expect(html).toContain('for="customerName"');
    expect(html).toContain("Customer Name");
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain(">*<");
    expect(html).toContain('id="customerName-error"');
    expect(html).toContain("Customer name is required.");
  });

  it("omits required marker and error slot when optional and valid", () => {
    const html = renderToStaticMarkup(
      createElement(
        DemandField,
        {
          id: "notes",
          label: "Additional Notes",
        },
        createElement("textarea", { id: "notes", name: "notes" }),
      ),
    );

    expect(html).toContain('for="notes"');
    expect(html).toContain("Additional Notes");
    expect(html).not.toContain(">*<");
    expect(html).not.toContain("-error");
  });
});

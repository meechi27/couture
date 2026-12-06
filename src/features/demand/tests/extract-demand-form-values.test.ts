import { describe, expect, it } from "vitest";
import { extractDemandFormValues } from "@/features/demand/lib/extract-demand-form-values";

describe("extractDemandFormValues", () => {
  it("extracts all demand form string fields and ignores productId", () => {
    const formData = new FormData();
    formData.set("productId", "prod-42");
    formData.set("customerName", "Amina Benali");
    formData.set("phone", "0555123456");
    formData.set("size", "M");
    formData.set("measurements", "Waist 70cm");
    formData.set("notes", "Call before delivery");

    const values = extractDemandFormValues(formData);

    expect(values).toEqual({
      customerName: "Amina Benali",
      phone: "0555123456",
      size: "M",
      measurements: "Waist 70cm",
      notes: "Call before delivery",
    });
  });

  it("omits fields that are absent from FormData", () => {
    const formData = new FormData();
    formData.set("customerName", "Amina");

    const values = extractDemandFormValues(formData);

    expect(values).toEqual({ customerName: "Amina" });
    expect("size" in values).toBe(false);
    expect("phone" in values).toBe(false);
  });

  it("preserves empty string values for blank text inputs", () => {
    const formData = new FormData();
    formData.set("customerName", "");
    formData.set("notes", "");

    const values = extractDemandFormValues(formData);

    expect(values).toEqual({
      customerName: "",
      notes: "",
    });
  });

  it("ignores File entries instead of coercing them to strings", () => {
    const formData = new FormData();
    formData.set("customerName", new File(["content"], "note.txt"));
    formData.set("phone", "0555123456");

    const values = extractDemandFormValues(formData);

    expect(values).toEqual({ phone: "0555123456" });
    expect("customerName" in values).toBe(false);
  });
});

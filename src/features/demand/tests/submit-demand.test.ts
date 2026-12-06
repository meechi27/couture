import { describe, expect, it } from "vitest";
import { submitDemand } from "@/features/demand/actions/submit-demand";
import {
  INITIAL_DEMAND_FORM_STATE,
  type DemandFormActionState,
} from "@/features/demand/demand-action.types";

function buildValidFormData(): FormData {
  const formData = new FormData();
  formData.set("productId", "prod-42");
  formData.set("customerName", "Amina Benali");
  formData.set("phone", "0555123456");
  formData.set("size", "M");
  formData.set("measurements", "Waist 70cm");
  formData.set("notes", "Afternoon delivery");
  return formData;
}

describe("submitDemand", () => {
  describe("valid submissions", () => {
    it("returns successMessage and clears errors and values when input is valid", async () => {
      const state = await submitDemand(
        INITIAL_DEMAND_FORM_STATE,
        buildValidFormData(),
      );

      expect(state.successMessage).toBe(
        "Your demand information passed validation.",
      );
      expect(state.errors).toEqual({});
      expect(state.formError).toBeNull();
      expect(state.values).toEqual({});
    });

    it("accepts valid submission when optional measurements and notes are empty", async () => {
      const formData = buildValidFormData();
      formData.set("measurements", "");
      formData.set("notes", "");

      const state = await submitDemand(INITIAL_DEMAND_FORM_STATE, formData);

      expect(state.successMessage).toBe(
        "Your demand information passed validation.",
      );
      expect(state.errors).toEqual({});
    });

    it("accepts 9-digit and formatted Algerian phone numbers", async () => {
      const formData = buildValidFormData();
      formData.set("phone", "555 12 34 56");

      const state = await submitDemand(INITIAL_DEMAND_FORM_STATE, formData);

      expect(state.successMessage).toBe(
        "Your demand information passed validation.",
      );
      expect(state.errors).toEqual({});
    });
  });

  describe("validation failures", () => {
    it("returns field errors and preserves submitted values when required fields are invalid", async () => {
      const formData = new FormData();
      formData.set("productId", "prod-42");
      formData.set("customerName", "A");
      formData.set("phone", "123");
      formData.set("measurements", "Custom length");

      const state = await submitDemand(INITIAL_DEMAND_FORM_STATE, formData);

      expect(state.successMessage).toBeNull();
      expect(state.formError).toBeNull();
      expect(state.errors.customerName).toBeDefined();
      expect(state.errors.phone).toBeDefined();
      expect(state.errors.size).toBeDefined();
      expect(state.values).toEqual({
        customerName: "A",
        phone: "123",
        measurements: "Custom length",
      });
    });

    it("returns errors when measurements or notes exceed 100 characters", async () => {
      const overLimit = "a".repeat(101);
      const formData = buildValidFormData();
      formData.set("measurements", overLimit);
      formData.set("notes", overLimit);

      const state = await submitDemand(INITIAL_DEMAND_FORM_STATE, formData);

      expect(state.successMessage).toBeNull();
      expect(state.errors.measurements).toBeDefined();
      expect(state.errors.notes).toBeDefined();
      expect(state.values.measurements).toBe(overLimit);
      expect(state.values.notes).toBe(overLimit);
    });

    it("does not expose a productId field error when productId is missing", async () => {
      const formData = buildValidFormData();
      formData.delete("productId");

      const state = await submitDemand(INITIAL_DEMAND_FORM_STATE, formData);

      expect(state.successMessage).toBeNull();
      expect("productId" in state.errors).toBe(false);
    });
  });

  describe("state transitions", () => {
    it("clears previous errors and formError when a later submission succeeds", async () => {
      const previousState: DemandFormActionState = {
        errors: { customerName: "Previous error" },
        formError: "Previous network error",
        successMessage: null,
        values: { customerName: "A" },
      };

      const state = await submitDemand(previousState, buildValidFormData());

      expect(state.errors).toEqual({});
      expect(state.formError).toBeNull();
      expect(state.values).toEqual({});
      expect(state.successMessage).toBe(
        "Your demand information passed validation.",
      );
    });

    it("clears a prior formError when a later submission fails validation", async () => {
      const previousState: DemandFormActionState = {
        errors: {},
        formError: "Previous network error",
        successMessage: null,
        values: {},
      };
      const formData = buildValidFormData();
      formData.set("customerName", "A");

      const state = await submitDemand(previousState, formData);

      expect(state.formError).toBeNull();
      expect(state.errors.customerName).toBeDefined();
    });
  });
});

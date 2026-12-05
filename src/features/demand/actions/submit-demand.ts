"use server";

import { z } from "zod";
import type { DemandFormActionState } from "@/features/demand/demand-action.types";
import type { DemandFormErrors } from "@/features/demand/demand-form.types";
import { demandSchema } from "@/features/demand/lib/demand-schema";
import { extractDemandFormValues } from "@/features/demand/lib/extract-demand-form-values";

type DemandSchemaField = keyof typeof demandSchema.shape;

export async function submitDemand(
  _previousState: DemandFormActionState,
  formData: FormData,
): Promise<DemandFormActionState> {
  const values = extractDemandFormValues(formData);
  const validation = demandSchema.safeParse({
    ...values,
    productId: formData.get("productId"),
  });

  if (!validation.success) {
    const fieldErrors = z.flattenError(validation.error).fieldErrors;
    const errors: DemandFormErrors = {};

    for (const field of Object.keys(demandSchema.shape) as DemandSchemaField[]) {
      if (field === "productId") continue;
      errors[field] = fieldErrors[field]?.[0];
    }

    return {
      errors,
      formError: null,
      successMessage: null,
      values,
    };
  }

  return {
    errors: {},
    formError: null,
    successMessage: "Your demand information passed validation.",
    values: {},
  };
}

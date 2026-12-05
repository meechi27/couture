import type { DemandFormValues } from "@/features/demand/demand-form.types";
import type { DemandFormField } from "@/features/demand/lib/demand-schema";

const DEMAND_FORM_FIELDS: readonly DemandFormField[] = [
  "customerName",
  "phone",
  "size",
  "measurements",
  "notes",
];

export function extractDemandFormValues(formData: FormData): DemandFormValues {
  const values: DemandFormValues = {};

  for (const field of DEMAND_FORM_FIELDS) {
    const entry = formData.get(field);
    if (typeof entry === "string") {
      values[field] = entry;
    }
  }

  return values;
}

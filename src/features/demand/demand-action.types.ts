import type {
  DemandFormErrors,
  DemandFormValues,
} from "@/features/demand/demand-form.types";

export interface DemandFormActionState {
  errors: DemandFormErrors;
  formError: string | null;
  successMessage: string | null;
  values: DemandFormValues;
}

export const INITIAL_DEMAND_FORM_STATE: DemandFormActionState = {
  errors: {},
  formError: null,
  successMessage: null,
  values: {},
};

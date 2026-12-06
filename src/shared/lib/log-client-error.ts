export interface ClientErrorContext {
  feature: string;
  action: string;
}

interface NormalizedError {
  name: string;
  message: string;
}

function normalizeError(error: unknown): NormalizedError {
  if (error instanceof Error) {
    return {
      name: error.name,
      message: error.message,
    };
  }

  if (typeof error === "string") {
    return {
      name: "NonErrorRejection",
      message: error,
    };
  }

  return {
    name: "UnknownError",
    message: "An unexpected non-error value was thrown.",
  };
}

export function logClientError(
  context: ClientErrorContext,
  error: unknown,
): void {
  const normalized = normalizeError(error);

  console.error({
    level: "error",
    feature: context.feature,
    action: context.action,
    errorName: normalized.name,
    errorMessage: normalized.message,
  });
}

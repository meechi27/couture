import { beforeEach, describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const mockUseFormStatus = vi.fn();

vi.mock("react-dom", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react-dom")>();
  return {
    ...actual,
    useFormStatus: () => mockUseFormStatus(),
  };
});

import { SubmitDemandButton } from "@/features/demand/ui/submit-demand-button";

describe("SubmitDemandButton", () => {
  beforeEach(() => {
    mockUseFormStatus.mockReset();
  });

  it("renders an enabled Submit Demand button when not pending", () => {
    mockUseFormStatus.mockReturnValue({ pending: false });

    const html = renderToStaticMarkup(createElement(SubmitDemandButton));

    expect(html).toContain('type="submit"');
    expect(html).toContain("Submit Demand");
    expect(html).not.toContain("Submitting…");
    expect(html).not.toContain("disabled=");
  });

  it("disables the button and shows Submitting… when pending", () => {
    mockUseFormStatus.mockReturnValue({ pending: true });

    const html = renderToStaticMarkup(createElement(SubmitDemandButton));

    expect(html).toContain("disabled");
    expect(html).toContain("Submitting…");
    expect(html).not.toContain("Submit Demand");
  });
});

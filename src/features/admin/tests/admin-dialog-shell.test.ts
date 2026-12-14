import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AdminDialogShell } from "@/features/admin/ui/admin-dialog-shell";

const SHELL_TITLE_ID = "test-dialog-title";
const SHELL_DESCRIPTION_ID = "test-dialog-description";

function renderShell({
  isOpen,
  role,
  panelClassName,
}: {
  isOpen: boolean;
  role: "dialog" | "alertdialog";
  panelClassName?: string;
}): string {
  return renderToStaticMarkup(
    createElement(
      AdminDialogShell,
      {
        isOpen,
        role,
        labelledBy: SHELL_TITLE_ID,
        describedBy: SHELL_DESCRIPTION_ID,
        onClose: () => undefined,
        panelClassName,
      },
      createElement("p", null, "Shell content"),
    ),
  );
}

describe("AdminDialogShell dialog semantics", () => {
  it("renders an accessible dialog around the supplied content", () => {
    const html = renderShell({ isOpen: true, role: "dialog" });

    expect(html).toContain('role="dialog"');
    expect(html).toContain('aria-modal="true"');
    expect(html).toContain(`aria-labelledby="${SHELL_TITLE_ID}"`);
    expect(html).toContain(`aria-describedby="${SHELL_DESCRIPTION_ID}"`);
    expect(html).toContain("Shell content");
  });

  it("supports the alertdialog role used by confirmation dialogs", () => {
    const html = renderShell({ isOpen: true, role: "alertdialog" });

    expect(html).toContain('role="alertdialog"');
    expect(html).not.toContain('role="dialog"');
  });

  it("keeps the base panel styling when a consumer adds its own class", () => {
    const html = renderShell({
      isOpen: true,
      role: "dialog",
      panelClassName: "max-w-md",
    });

    expect(html).toContain("w-full rounded-xl bg-white p-6 shadow-xl");
    expect(html).toContain("max-w-md");
  });
});

describe("AdminDialogShell closed state", () => {
  it("renders nothing while closed", () => {
    expect(renderShell({ isOpen: false, role: "dialog" })).toBe("");
  });
});

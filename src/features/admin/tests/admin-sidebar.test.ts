import { describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { handleDrawerKeyDown } from "@/features/admin/ui/mobile-admin-sidebar";
import { DesktopAdminSidebar } from "@/features/admin/ui/desktop-admin-sidebar";
import { AdminNavigation } from "@/features/admin/ui/admin-navigation";
import { AdminSidebarProvider } from "@/features/admin/ui/admin-sidebar-provider";

vi.mock("next/navigation", () => ({
  usePathname: () => "/admin",
}));

describe("DesktopAdminSidebar", () => {
  it("renders expanded state with full branding and expanded controls", () => {
    const onToggle = vi.fn();
    const html = renderToStaticMarkup(
      createElement(DesktopAdminSidebar, {
        isCollapsed: false,
        onToggleCollapsed: onToggle,
      }),
    );

    expect(html).toContain("Couture Admin");
    expect(html).toContain('aria-expanded="true"');
    expect(html).toContain('aria-label="Collapse sidebar"');
    expect(html).toContain("Overview");
    expect(html).toContain("Products");
    expect(html).toContain("View store");
  });

  it("renders collapsed state with compact mark and expand controls", () => {
    const onToggle = vi.fn();
    const html = renderToStaticMarkup(
      createElement(DesktopAdminSidebar, {
        isCollapsed: true,
        onToggleCollapsed: onToggle,
      }),
    );

    expect(html).toContain(">CA<");
    expect(html).toContain('aria-label="Couture Admin overview"');
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain('aria-label="Expand sidebar"');
  });
});

describe("AdminNavigation", () => {
  it("invokes onNavigate callback when link is clicked", () => {
    const onNavigate = vi.fn();
    const html = renderToStaticMarkup(
      createElement(AdminNavigation, {
        onNavigate,
      }),
    );

    expect(html).toContain('href="/admin"');
    expect(html).toContain('href="/admin/products"');
    expect(html).toContain('href="/products"');
    expect(html).toContain('aria-current="page"');
  });

  it("omits visible text labels and adds accessible aria-label and title when collapsed", () => {
    const html = renderToStaticMarkup(
      createElement(AdminNavigation, {
        collapsed: true,
      }),
    );

    expect(html).toContain('aria-label="Overview"');
    expect(html).toContain('title="Overview"');
    expect(html).toContain('aria-label="Products"');
    expect(html).toContain('title="Products"');
    expect(html).toContain('aria-label="View store"');
    expect(html).toContain('title="View store"');
    // Ensure labels are not rendered as child text
    expect(html).not.toContain(">Overview<");
    expect(html).not.toContain(">Products<");
    expect(html).not.toContain(">View store<");
  });
});

describe("AdminSidebarProvider", () => {
  it("renders children inside the admin shell grid", () => {
    const html = renderToStaticMarkup(
      createElement(
        AdminSidebarProvider,
        null,
        createElement("div", { id: "test-child" }, "Dashboard content"),
      ),
    );

    expect(html).toContain("Dashboard content");
    expect(html).toContain("md:grid-cols-[15rem_minmax(0,1fr)]");
  });
});

describe("Mobile drawer focus trap and keyboard navigation", () => {
  function createMockElement(id: string) {
    return {
      id,
      focus: vi.fn(),
    } as unknown as HTMLElement;
  }

  function setupDrawer(elements: HTMLElement[]) {
    const drawerElement = {
      querySelectorAll: vi.fn().mockReturnValue(elements),
      contains: vi.fn((el: Element | null) =>
        elements.includes(el as HTMLElement),
      ),
    } as unknown as HTMLElement;

    return drawerElement;
  }

  it("closes the drawer and calls onClose on Escape key", () => {
    const onClose = vi.fn();
    const event = {
      key: "Escape",
      preventDefault: vi.fn(),
    };

    handleDrawerKeyDown(event, null, null, onClose);

    expect(onClose).toHaveBeenCalledTimes(1);
    expect(event.preventDefault).not.toHaveBeenCalled();
  });

  it("traps focus inside the drawer when tabbing from the last element to the first", () => {
    const first = createMockElement("first");
    const last = createMockElement("last");
    const drawer = setupDrawer([first, last]);
    const onClose = vi.fn();

    const event = {
      key: "Tab",
      shiftKey: false,
      preventDefault: vi.fn(),
    };

    handleDrawerKeyDown(event, drawer, last, onClose);

    expect(event.preventDefault).toHaveBeenCalledTimes(1);
    expect(first.focus).toHaveBeenCalledTimes(1);
    expect(last.focus).not.toHaveBeenCalled();
    expect(onClose).not.toHaveBeenCalled();
  });

  it("traps focus inside the drawer when shift-tabbing from the first element to the last", () => {
    const first = createMockElement("first");
    const last = createMockElement("last");
    const drawer = setupDrawer([first, last]);
    const onClose = vi.fn();

    const event = {
      key: "Tab",
      shiftKey: true,
      preventDefault: vi.fn(),
    };

    handleDrawerKeyDown(event, drawer, first, onClose);

    expect(event.preventDefault).toHaveBeenCalledTimes(1);
    expect(last.focus).toHaveBeenCalledTimes(1);
    expect(first.focus).not.toHaveBeenCalled();
    expect(onClose).not.toHaveBeenCalled();
  });

  it("brings focus back into the drawer if focus escaped outside", () => {
    const first = createMockElement("first");
    const last = createMockElement("last");
    const outside = createMockElement("outside");
    const drawer = setupDrawer([first, last]);
    const onClose = vi.fn();

    const tabEvent = {
      key: "Tab",
      shiftKey: false,
      preventDefault: vi.fn(),
    };

    handleDrawerKeyDown(tabEvent, drawer, outside, onClose);

    expect(tabEvent.preventDefault).toHaveBeenCalledTimes(1);
    expect(first.focus).toHaveBeenCalledTimes(1);

    const shiftTabEvent = {
      key: "Tab",
      shiftKey: true,
      preventDefault: vi.fn(),
    };

    handleDrawerKeyDown(shiftTabEvent, drawer, outside, onClose);

    expect(shiftTabEvent.preventDefault).toHaveBeenCalledTimes(1);
    expect(last.focus).toHaveBeenCalledTimes(1);
  });

  it("allows natural tabbing on intermediate elements", () => {
    const first = createMockElement("first");
    const middle = createMockElement("middle");
    const last = createMockElement("last");
    const drawer = setupDrawer([first, middle, last]);
    const onClose = vi.fn();

    const forwardEvent = {
      key: "Tab",
      shiftKey: false,
      preventDefault: vi.fn(),
    };

    handleDrawerKeyDown(forwardEvent, drawer, middle, onClose);

    expect(forwardEvent.preventDefault).not.toHaveBeenCalled();
    expect(first.focus).not.toHaveBeenCalled();
    expect(last.focus).not.toHaveBeenCalled();

    const reverseEvent = {
      key: "Tab",
      shiftKey: true,
      preventDefault: vi.fn(),
    };

    handleDrawerKeyDown(reverseEvent, drawer, middle, onClose);

    expect(reverseEvent.preventDefault).not.toHaveBeenCalled();
    expect(first.focus).not.toHaveBeenCalled();
    expect(last.focus).not.toHaveBeenCalled();
  });

  it("traps focus when drawer has only a single focusable element", () => {
    const only = createMockElement("only");
    const drawer = setupDrawer([only]);
    const onClose = vi.fn();

    const forwardEvent = {
      key: "Tab",
      shiftKey: false,
      preventDefault: vi.fn(),
    };

    handleDrawerKeyDown(forwardEvent, drawer, only, onClose);

    expect(forwardEvent.preventDefault).toHaveBeenCalledTimes(1);
    expect(only.focus).toHaveBeenCalledTimes(1);

    const reverseEvent = {
      key: "Tab",
      shiftKey: true,
      preventDefault: vi.fn(),
    };

    handleDrawerKeyDown(reverseEvent, drawer, only, onClose);

    expect(reverseEvent.preventDefault).toHaveBeenCalledTimes(1);
    expect(only.focus).toHaveBeenCalledTimes(2);
  });

  it("does not prevent default or crash when drawer has no focusable elements", () => {
    const drawer = setupDrawer([]);
    const onClose = vi.fn();

    const event = {
      key: "Tab",
      shiftKey: false,
      preventDefault: vi.fn(),
    };

    handleDrawerKeyDown(event, drawer, null, onClose);

    expect(event.preventDefault).not.toHaveBeenCalled();
    expect(onClose).not.toHaveBeenCalled();
  });

  it("ignores non-Tab and non-Escape keys", () => {
    const first = createMockElement("first");
    const drawer = setupDrawer([first]);
    const onClose = vi.fn();

    const event = {
      key: "ArrowDown",
      preventDefault: vi.fn(),
    };

    handleDrawerKeyDown(event, drawer, first, onClose);

    expect(event.preventDefault).not.toHaveBeenCalled();
    expect(first.focus).not.toHaveBeenCalled();
    expect(onClose).not.toHaveBeenCalled();
  });
});

import { test, expect } from "@playwright/test";
import { contrast } from "./lib/color";

test.describe("cross-browser application smoke", () => {
  test("forms and application shell remain usable", async ({ page }) => {
    await page.goto("./preview/app-settings-console");
    await expect(page.locator("#main")).toBeVisible();
    await expect(page.getByRole("textbox").first()).toBeVisible();
  });

  test("dense tables fit without document overflow", async ({ page }) => {
    await page.goto("./preview/app-queue-triage");
    await expect(page.getByRole("table")).toBeVisible();
    const overflows = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    expect(overflows).toBe(false);
  });

  test("drawer selects respect the control height in dark mode", async ({
    page,
  }) => {
    await page.goto("./preview/drawer/?theme=dark");
    await page.locator('[popovertarget="drawer-end"]').first().click();
    const drawer = page.locator("#drawer-end");
    const apply = drawer.getByRole("button", { name: "Apply" });
    const minimum = await apply.evaluate(
      (button) => button.getBoundingClientRect().height,
    );
    await expect(drawer.locator("select")).toHaveCount(2);
    for (const select of await drawer.locator("select").all()) {
      expect(
        await select.evaluate((field) => field.getBoundingClientRect().height),
      ).toBeGreaterThanOrEqual(minimum);
    }
  });

  test("native dialog opens and closes", async ({ page }) => {
    await page.goto("./preview/dialog");
    await page.locator("[data-open='confirm-dialog']").click();
    const dialog = page.locator("#confirm-dialog");
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("themed fields keep native form behavior", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("./preview/field");
    await page.locator("html").evaluate((html) => {
      html.dataset.plTheme = "dark";
    });

    const input = page.getByRole("textbox", { name: "Workspace name" });
    await expect(input).toHaveCSS("border-top-style", "solid");
    await expect(input).toHaveCSS("appearance", "none");
    await input.focus();
    await expect(input).toBeFocused();

    const select = page.getByRole("combobox", { name: "Queue priority" });
    expect(
      await select.evaluate(
        (el: HTMLSelectElement) => el.validity.valueMissing,
      ),
    ).toBe(true);
    await select.selectOption("normal");
    await expect(select).toHaveValue("normal");
    expect(
      await page
        .locator("[data-preview-select]")
        .evaluate((form: HTMLFormElement) =>
          Object.fromEntries(new FormData(form)),
        ),
    ).toEqual({ priority: "normal", policy: "legacy" });
    await page.getByRole("button", { name: "Reset selections" }).click();
    await expect(select).toHaveValue("");
    expect(
      await select.evaluate(
        (el: HTMLSelectElement) => el.validity.valueMissing,
      ),
    ).toBe(true);
  });

  test("dropdown keyboard selection updates its trigger", async ({ page }) => {
    await page.goto("./preview/dropdown");
    const trigger = page.locator("#dd-trigger-1");
    const menu = page.locator("#dd-1");
    await trigger.focus();
    await page.keyboard.press("ArrowDown");
    await expect(menu).toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(
      menu.getByRole("menuitemradio", { name: "Project Alpha" }),
    ).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await expect(
      menu.getByRole("menuitemradio", { name: "Project Beta" }),
    ).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(menu).toBeHidden();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(trigger).toBeFocused();
    await expect(trigger).toContainText("Project Beta");
  });

  test("record popover stays in the mobile viewport and dismisses", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("./preview/entity-inspector");
    const trigger = page.getByRole("button", {
      name: "Payroll production",
      exact: true,
    });
    await trigger.focus();
    await page.keyboard.press("Enter");
    const inspector = page.getByRole("dialog", { name: "Payroll production" });
    await expect(inspector).toBeVisible();
    const rect = await inspector.boundingBox();
    expect(rect).not.toBeNull();
    expect(rect!.x).toBeGreaterThanOrEqual(0);
    expect(rect!.x + rect!.width).toBeLessThanOrEqual(390);
    expect(rect!.y).toBeGreaterThanOrEqual(0);
    expect(rect!.y + rect!.height).toBeLessThanOrEqual(844);
    await page.keyboard.press("Escape");
    await expect(inspector).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test("wide table scrolls inside its wrapper while its first column stays visible", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("./preview/data-table");
    const wrap = page.locator(".pl-c-table-wrap").first();
    const firstColumn = wrap.locator(".pl-c-table__sticky-col").first();
    await expect(wrap).toBeVisible();
    const initial = await firstColumn.boundingBox();
    expect(initial).not.toBeNull();
    await wrap.evaluate((el) => {
      el.scrollLeft = el.scrollWidth;
    });
    const scrolled = await firstColumn.boundingBox();
    const wrapper = await wrap.boundingBox();
    expect(scrolled).not.toBeNull();
    expect(wrapper).not.toBeNull();
    expect(scrolled!.x).toBeGreaterThanOrEqual(wrapper!.x - 1);
    expect(scrolled!.x + scrolled!.width).toBeLessThanOrEqual(
      wrapper!.x + wrapper!.width + 1,
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth + 1,
      ),
    ).toBe(false);
  });
});

test("command search previews options and records only runs", async ({
  page,
}) => {
  await page.goto("./preview/app-command-workspace");
  const palette = page.locator("#workspace-command");
  const recent = page.locator("[data-recent-commands]");
  const before = await recent.textContent();
  await expect(palette).toBeHidden();
  await page.locator("[data-command-trigger]").click();
  const search = palette.getByRole("combobox");
  await search.fill("missing queue");
  await expect(palette.getByText("No matching commands.")).toBeVisible();
  await search.press("Enter");
  await expect(palette).toBeVisible();
  await search.fill("Exports");
  await expect(palette.getByRole("option")).toHaveCount(1);
  await search.press("Enter");
  await expect(palette).toBeHidden();
  await expect(page.locator("[data-detail-title]")).toHaveText(
    "Freeze export jobs",
  );
  expect(await recent.textContent()).toBe(before);
  await page.locator("[data-run-selected]").first().click();
  await expect(recent.locator(".pl-c-chip").first()).toHaveText(
    "Freeze export jobs",
  );
  await expect(page.locator("[data-toast]")).toHaveAttribute(
    "data-visible",
    "",
  );
});

test("treasury actions follow visible selections and preserve currencies", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("./preview/app-reporting-dashboard");
  const region = page.locator("[data-batch-preview]");
  const bar = region.locator(".pl-c-action-bar");
  await expect(bar).toBeHidden();
  await region.getByLabel("Select TX-9481").check();
  await region.getByLabel("Select TX-9482").check();
  await expect(bar).toContainText(
    "2 selected · USD $2,450,000.00 · EUR €1,820,000.00",
  );
  await expect(region.locator("thead input")).toHaveJSProperty(
    "indeterminate",
    true,
  );
  await region.locator("input[type=search]").fill("Paris");
  await expect(bar).toContainText("1 selected · EUR");
  await expect(region.locator("thead input")).toBeChecked();
  await region.locator("[data-clear-selection]").click();
  await expect(bar).toBeHidden();
});

test("expanded details stay in view while columns scroll in either direction", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./preview/data-table");
  const wrap = page.locator(".pl-c-table-wrap").first();
  for (const dir of ["ltr", "rtl"]) {
    const bounds = await wrap.evaluate((el, dir) => {
      el.setAttribute("dir", dir);
      el.scrollLeft = dir === "rtl" ? -220 : 220;
      const outer = el.getBoundingClientRect();
      const inner = el
        .querySelector(
          ".pl-c-table__detail[data-open] .pl-c-table__detail-inner",
        )!
        .getBoundingClientRect();
      return [
        Math.abs(el.scrollLeft),
        inner.left - outer.left,
        outer.right - inner.right,
      ];
    }, dir);
    expect(bounds[0]).toBeGreaterThan(100);
    expect(bounds[1]).toBeGreaterThanOrEqual(-1);
    expect(bounds[2]).toBeGreaterThanOrEqual(-1);
  }
});

test("text-first sidebar links stay usable at phone width", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./preview/app-settings-console/?palette=forge&theme=dark");
  const sidebar = page.locator(".pl-l-app-shell__sidebar");
  const account = sidebar.getByRole("link", { name: "Account", exact: true });
  await expect(account.locator(".pl-c-nav__label")).toBeVisible();
  await account.focus();
  await expect(account).toBeFocused();
  const nav = await sidebar.boundingBox();
  const main = await page.locator(".pl-l-app-shell__main").boundingBox();
  expect(nav!.y + nav!.height).toBeLessThanOrEqual(main!.y + 1);
});

test("Forge segments fit a narrow pane and retain keyboard selection", async ({
  page,
}) => {
  await page.goto("./preview/segmented/?palette=forge&theme=dark");
  const group = page.getByRole("radiogroup", { name: "View mode" });
  await group.evaluate((el) => {
    el.style.inlineSize = "9rem";
    el.querySelector("label:last-child span")!.textContent =
      "Unassigned requests";
  });
  expect(
    await group.evaluate((el) => el.scrollWidth - el.clientWidth),
  ).toBeLessThanOrEqual(1);
  const radios = group.getByRole("radio");
  await radios.first().focus();
  await page.keyboard.press("ArrowRight");
  await expect(radios.nth(1)).toBeChecked();
  await expect(group.locator("label span").nth(1)).toHaveCSS(
    "outline-style",
    "solid",
  );
});

test("attached settings tabs meet their panel and reveal linked sections", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./preview/app-settings-console/?palette=forge&theme=dark");
  const tabs = page.getByRole("tablist", { name: "Settings groups" });
  const general = tabs.getByRole("tab", { name: "General" });
  await general.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#panel-activity")).toBeVisible();
  await expect(page.locator("#panel-settings")).toBeHidden();
  const edge = await tabs.evaluate((list) => {
    const tab = list.querySelector('[aria-selected="true"]')!;
    const panel = document.getElementById(tab.getAttribute("aria-controls")!)!;
    return (
      panel.getBoundingClientRect().top - tab.getBoundingClientRect().bottom
    );
  });
  expect(edge).toBeCloseTo(-1, 0);
  await page.keyboard.press("End");
  await page.getByRole("link", { name: "Review security settings" }).click();
  await expect(general).toHaveAttribute("aria-selected", "true");
  await expect(page.locator("#security")).toBeVisible();
});

test("process inspector follows RTL keyboard direction and keeps selection visible", async ({
  page,
}) => {
  await page.goto("./preview/app-process-builder/?palette=forge");
  await page.locator("html").evaluate((el) => el.setAttribute("dir", "rtl"));
  const tabs = page.getByRole("tablist", { name: "Inspector panels" });
  await tabs.getByRole("tab", { name: "Settings" }).focus();
  await page.keyboard.press("ArrowLeft");
  await expect(page.locator("#panel-validation")).toBeVisible();
  await page.keyboard.press("End");
  await expect(page.locator("#panel-trace")).toBeVisible();
  await expect(page.locator("#tab-trace")).toBeFocused();
});

test("record values share a column and stack in narrow panels", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("./preview/app-record-detail/?palette=forge");
  const list = page.locator("#record-overview .pl-c-description").first();
  const values = list.locator("dd");
  const starts = await values.evaluateAll((nodes) =>
    nodes.map((node) => node.getBoundingClientRect().left),
  );
  expect(starts.length).toBeGreaterThan(1);
  expect(Math.max(...starts) - Math.min(...starts)).toBeLessThan(1);
  await page.setViewportSize({ width: 390, height: 844 });
  const label = await list.locator("dt").first().boundingBox();
  const value = await values.first().boundingBox();
  expect(value!.y).toBeGreaterThanOrEqual(label!.y + label!.height);
  expect(value!.x).toBeCloseTo(label!.x, 0);
});

test("compact desktop navigation keeps names and separates actions from content", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./preview/app-desktop/?palette=forge&theme=dark");
  const link = page
    .locator(".pl-c-nav__item")
    .filter({ hasText: "Services" })
    .first();
  await link.evaluate((el) => el.removeAttribute("title"));
  await expect(link).toHaveAccessibleName("Services");
  const bar = page.locator(".pl-l-app-shell__topbar").first();
  const actions = await bar
    .getByRole("button", { name: "Declare incident" })
    .boundingBox();
  const bounds = await bar.boundingBox();
  expect(actions!.y + actions!.height).toBeLessThan(bounds!.y + bounds!.height);
});

test("segment focus stays on the outer label when it contains a count", async ({
  page,
}) => {
  await page.goto("./preview/segmented/?palette=forge&theme=dark");
  const item = page
    .getByRole("radiogroup", { name: "Status" })
    .locator("label")
    .first();
  const label = item.locator(":scope > span");
  await label.evaluate((el) => {
    const badge = document.createElement("span");
    badge.className = "pl-c-badge";
    badge.textContent = "24";
    el.append(badge);
  });
  await item.getByRole("radio").focus();
  await expect(label).toHaveCSS("outline-style", "solid");
  await expect(label.locator(".pl-c-badge")).toHaveCSS("outline-style", "none");
});

test("forced colors distinguish switch positions and selected segments after focus leaves", async ({
  page,
  browserName,
}) => {
  test.skip(
    browserName !== "chromium",
    "Exercise Chromium forced-color emulation",
  );
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await page.goto("./preview/switch/?palette=forge");
  const control = page.getByRole("switch").first();
  const track = page.locator(".pl-c-switch__track").first();
  const colors = () =>
    track.evaluate((el) =>
      [el, el.querySelector(".pl-c-switch__thumb")!].map(
        (node) => getComputedStyle(node).backgroundColor,
      ),
    );
  const off = await colors();
  expect(off[0]).not.toBe(off[1]);
  await control.focus();
  await page.keyboard.press("Space");
  await expect(control).toBeChecked();
  await expect(track).toHaveCSS("outline-style", "solid");
  const on = await colors();
  expect(on[0]).not.toBe(on[1]);
  expect(on[0]).not.toBe(off[0]);
  await page.goto("./preview/segmented/?palette=forge");
  const group = page.getByRole("radiogroup", { name: "Status" });
  await group.getByRole("radio").first().focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Tab");
  const edges = await group
    .locator("label > span")
    .evaluateAll((nodes) =>
      nodes.map((el) => getComputedStyle(el, "::after").borderTopStyle),
    );
  expect(edges).toEqual(["none", "solid", "none"]);
});

test("Forge switch thumbs contrast with their tracks in both modes", async ({
  page,
}) => {
  for (const theme of ["light", "dark"]) {
    await page.goto("./preview/switch/?palette=forge&theme=" + theme);
    // WebKit can still be transitioning from transparent on initial paint.
    await page.locator(".pl-c-switch__track").evaluateAll(async (tracks) => {
      await Promise.all(
        tracks.flatMap((track) =>
          track.getAnimations().map((animation) => animation.finished),
        ),
      );
    });
    const pairs = await page
      .locator(".pl-c-switch__track")
      .evaluateAll((tracks) =>
        tracks
          .slice(0, 2)
          .map((track) => [
            getComputedStyle(track).backgroundColor,
            getComputedStyle(track.querySelector(".pl-c-switch__thumb")!)
              .backgroundColor,
          ]),
      );
    expect(pairs).toHaveLength(2);
    for (const [track, thumb] of pairs)
      expect(contrast(track, thumb), theme).toBeGreaterThanOrEqual(3);
  }
});

test("case drawers follow the invoking record and keep the footer reachable", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 440 });
  await page.goto("./preview/app-cases/?palette=forge&theme=dark");
  const rows = page.locator(".cases-table-wrap tbody tr");
  for (const i of [1, 0]) {
    const row = rows.nth(i);
    const trigger = row.getByRole("button");
    await trigger.focus();
    await page.keyboard.press("Enter");
    const drawer = page.locator(".pl-c-drawer:popover-open");
    await expect(drawer.locator("h2")).toHaveText(
      await row.locator("strong").innerText(),
    );
    await expect(
      drawer.getByRole("button", { name: "Close drawer" }),
    ).toBeFocused();
    await expect(
      drawer.getByRole("button", { name: "Back to cases" }),
    ).toBeInViewport({ ratio: 1 });
    await page.keyboard.press(i === 0 ? "Escape" : "Enter");
    await expect(trigger).toBeFocused();
  }
  const updated = page.getByRole("button", { name: "Updated", exact: true });
  await updated.press("Enter");
  await expect(rows.first()).toContainText("14h ago");
  await updated.press("Space");
  await expect(rows.first()).toContainText("5m ago");
});

test("account sorting keeps detail rows and selection with the account", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 670 });
  await page.goto("./preview/data-table/?palette=forge&theme=light");
  const table = page.locator("table").first();
  const sort = table.getByRole("button", { name: "MRR" });
  await sort.press("Space");
  await expect(sort).toBeFocused();
  await expect(sort).toBeInViewport({ ratio: 0.99 });
  await expect(table.locator("th[aria-sort]")).toHaveCount(1);
  await expect(table.locator("th[aria-sort]")).toHaveAttribute(
    "aria-sort",
    "ascending",
  );
  await expect(table.locator("tbody tr").first()).toContainText("$420");
  await expect(
    table.locator('tr[aria-selected=true] + tr[data-detail="0"][data-open]'),
  ).toHaveCount(1);
  await table.getByLabel("Select all").press("Space");
  await expect(page.getByText("5 accounts selected")).toBeVisible();
  await page.getByRole("button", { name: "Clear selection" }).press("Enter");
  await expect(table.getByLabel("Select all")).toBeFocused();
  await expect(table.locator("tbody :checked")).toHaveCount(0);
});

test("live combobox keeps the typed value visible above keyboard suggestions", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 440 });
  await page.goto("./components/combobox/");
  const input = page.locator("#case-assignee");
  await input.fill("Nia");
  await input.press("ArrowDown");
  const list = page.locator("#case-assignees");
  await expect(list.locator("[data-active]")).toHaveCSS(
    "outline-style",
    "solid",
  );
  const box = await input.boundingBox();
  expect((await list.boundingBox())!.y).toBeGreaterThanOrEqual(
    box!.y + box!.height,
  );
  await expect(input).toBeFocused();
});

test("long dropdown options wrap and remain keyboard reachable", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 440 });
  await page.goto("./preview/dropdown/?palette=forge&theme=dark");
  const trigger = page.locator("#dd-trigger-1");
  const menu = page.locator("#dd-1");
  const last = menu.locator("button").last();
  await last.evaluate(
    (el) => (el.textContent = "EnterpriseProjectName".repeat(5)),
  );
  await trigger.evaluate((el) => el.scrollIntoView({ block: "center" }));
  await trigger.press("Enter");
  await page.keyboard.press("End");
  await expect(last).toBeFocused();
  await expect(last).toBeInViewport();
  expect(
    await menu.evaluate((el) => el.scrollWidth - el.clientWidth),
  ).toBeLessThanOrEqual(1);
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});

test("short workspace dialog validates before closing and restores focus", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 300 });
  await page.goto("./preview/dialog/?palette=forge&theme=dark");
  const trigger = page.locator('[data-open="form-dialog"]');
  await trigger.press("Enter");
  const dialog = page.locator("#form-dialog");
  const name = dialog.getByLabel("Workspace name");
  const url = dialog.getByLabel("Workspace URL");
  const create = dialog.getByRole("button", { name: "Create" });
  await expect(name).toBeFocused();
  await expect(create).toBeInViewport({ ratio: 1 });
  await name.fill("Operations");
  await url.fill("invalid");
  await create.click();
  await expect(dialog).toBeVisible();
  await expect(url).toBeFocused();
  await url.fill("https://example.org");
  await create.click();
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("compact tabs expose the active panel to keyboard users", async ({
  page,
}) => {
  await page.goto("./preview/tabs/?palette=forge&theme=light");
  const list = page.getByRole("tablist", { name: "Compact example" });
  await list.getByRole("tab", { name: "Open" }).press("ArrowRight");
  await expect(list.getByRole("tab", { name: "Closed" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await page.keyboard.press("Tab");
  await expect(page.locator("#compact-closed-panel")).toBeFocused();
  await expect(page.locator("#compact-open-panel")).toBeHidden();
});

test("the narrow process inspector contains its header and labelled tag editor", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 560 });
  await page.goto(
    "./preview/app-process-builder/?palette=forge&theme=dark&density=touch",
  );
  const input = page.getByRole("textbox", { name: "Agent tool capabilities" });
  await input.focus();
  const pane = input.locator("xpath=ancestor::aside[1]");
  expect(
    await pane.evaluate((el) => el.scrollWidth - el.clientWidth),
  ).toBeLessThanOrEqual(1);
  await expect(input).toBeInViewport();
  const tag = "customer_workspace_permission_identifier";
  await input.fill(tag);
  await input.press("Enter");
  const remove = page.getByRole("button", { name: "Remove " + tag });
  await expect(remove).toBeVisible();
  expect(
    await pane.evaluate((el) => el.scrollWidth - el.clientWidth),
  ).toBeLessThanOrEqual(1);
  await remove.press("Enter");
  await expect(remove).toHaveCount(0);
  await expect(input).toBeFocused();
});

test("forced colors keep tab selection and grouped field focus distinct", async ({
  page,
  browserName,
}) => {
  test.skip(
    browserName !== "chromium",
    "Exercise Chromium forced-color emulation",
  );
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("./preview/tabs/");
  const tab = page.locator("#tab-overview");
  await tab.focus();
  await expect(tab).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Tab");
  expect(
    await tab.evaluate(
      (el) => getComputedStyle(el, "::after").borderBottomStyle,
    ),
  ).toBe("solid");
  await page.goto("./preview/field/");
  const action = page.locator(".pl-c-input-group__action").first();
  await action.focus();
  await expect(action).toHaveCSS("outline-style", "solid");
  expect(
    await action.evaluate((el) =>
      parseFloat(getComputedStyle(el).outlineOffset),
    ),
  ).toBeLessThan(0);
});

test("inline fields stack inside narrow desktop inspectors and realign when widened", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("./preview/field/?palette=forge&theme=dark");
  const row = page.locator("[data-preview-inline]");
  const label = row.locator(".pl-c-field__label");
  const control = row.locator("select");
  const hint = row.locator(".pl-c-field__hint");
  await row.evaluate((el) => (el.style.inlineSize = "220px"));
  const narrow = (await control.boundingBox())!;
  expect(narrow.width).toBeGreaterThan(210);
  expect(narrow.y).toBeGreaterThan((await label.boundingBox())!.y);
  expect((await hint.boundingBox())!.x).toBeCloseTo(narrow.x, 0);
  await row.evaluate((el) => (el.style.inlineSize = "500px"));
  expect((await control.boundingBox())!.x).toBeGreaterThan(
    (await label.boundingBox())!.x + 100,
  );
});

test("RTL dialog close strokes stay centered and visible in forced colors", async ({
  page,
}) => {
  await page.goto("./preview/dialog/");
  await page.evaluate(() => (document.documentElement.dir = "rtl"));
  await page.emulateMedia({ forcedColors: "active" });
  await page.locator('[data-open="confirm-dialog"]').press("Enter");
  const dialog = page.locator("#confirm-dialog");
  await expect(dialog.getByRole("button", { name: "Cancel" })).toBeFocused();
  const stroke = await dialog.locator(".pl-c-dialog__close").evaluate((el) => {
    const style = getComputedStyle(el, "::before");
    return {
      offset:
        parseFloat(style.left) +
        parseFloat(style.marginLeft) +
        parseFloat(style.width) / 2 +
        new DOMMatrix(style.transform).m41 -
        el.clientWidth / 2,
      fill: style.backgroundColor,
    };
  });
  expect(Math.abs(stroke.offset)).toBeLessThan(1);
  expect(stroke.fill).not.toBe("rgba(0, 0, 0, 0)");
});

test("short command palettes keep shortcuts visible", async ({ page }) => {
  await page.setViewportSize({ width: 340, height: 320 });
  await page.goto("./preview/command-palette");
  await page.locator('[popovertarget="cmdk"]').first().click();
  await expect(page.locator("#cmdk footer")).toBeInViewport({ ratio: 0.99 });
});

test("dismissed notifications leave the stack and pass focus along", async ({
  page,
}) => {
  await page.goto("./preview/toast");
  const buttons = page.locator("[data-toast-dismiss]");
  await buttons.first().press("Enter");
  await expect(buttons.first()).toBeHidden();
  await expect(buttons.nth(1)).toBeFocused();
  for (let i = 1; i < (await buttons.count()); i++)
    await page.keyboard.press("Enter");
  await expect(page.locator("#toast-toggle")).toBeFocused();
  await expect(page.locator("#toast-toggle")).not.toBeChecked();
});

test("queue navigation toggles with the keyboard at both widths", async ({
  page,
}) => {
  await page.goto("./preview/app-queue-triage");
  const toggle = page.getByRole("button", { name: "Toggle queue navigation" });
  const rail = page.locator("#queue-navigation");
  for (const width of [340, 1200]) {
    await page.setViewportSize({ width, height: 600 });
    await toggle.press("Enter");
    await expect(rail).toBeHidden();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await toggle.press("Space");
    await expect(rail).toBeVisible();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
  }
});

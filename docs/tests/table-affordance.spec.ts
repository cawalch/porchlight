import { test, expect } from "@playwright/test";
import { compositeOver, deltaL } from "./lib/color";

/**
 * Data table affordance guard.
 *
 * Two checks:
 *   1. Row hover: the hover wash must be perceptibly distinct from the default
 *      row bg (catches an invisible hover if surface-2 ever drifts too close).
 *   2. Sticky header: the header has an opaque background so scrolling rows
 *      don't show through (catches a transparent header bug).
 */

const HOVER_DL = 0.02; // hover wash must shift ≥2% lightness (rows are subtle)
const SELECTED_DL = 0.03; // selected rows should be more prominent than hover

test("table row hover is perceptibly distinct", async ({ page }) => {
  await page.goto("./preview/data-table");
  const row = page.locator(".pl-c-table tbody tr").nth(1); // skip the selected first row
  const surface = await page
    .locator(".pl-c-table-wrap")
    .first()
    .evaluate((el) => getComputedStyle(el).backgroundColor);
  const defColor = await row.evaluate(
    (el) => getComputedStyle(el).backgroundColor,
  );
  await row.hover();
  await page.waitForTimeout(200); // let the bg transition settle
  const hoverColor = await row.evaluate(
    (el) => getComputedStyle(el).backgroundColor,
  );
  // Composite over the surface: default row bg is transparent, so judge what
  // the eye actually sees against the wrap background.
  const dl = deltaL(
    compositeOver(hoverColor, surface),
    compositeOver(defColor, surface),
  );
  console.log(
    `[table] row def=${defColor} hover=${hoverColor} surface=${surface} ΔL=${dl.toFixed(4)}`,
  );
  expect(
    dl,
    `row hover must differ from default by ≥ ${HOVER_DL}`,
  ).toBeGreaterThanOrEqual(HOVER_DL);
});

test("table selected row is perceptibly distinct and carries an accent bar", async ({
  page,
}) => {
  await page.goto("./preview/data-table");
  // Rows transition their background on initial paint. Under a fully parallel
  // run, sampling immediately can catch the selected row at transparent even
  // though it settles to the correct accent wash one frame later.
  await page.waitForTimeout(200);
  const states = await page.evaluate(() => {
    const wrap = document.querySelector(".pl-c-table-wrap") as HTMLElement;
    const selected = document.querySelector(
      ".pl-c-table tbody tr[aria-selected='true']",
    ) as HTMLElement;
    const unselected = document.querySelector(
      ".pl-c-table tbody tr:not([aria-selected='true']):not(.pl-c-table__detail)",
    ) as HTMLElement;
    if (!wrap || !selected || !unselected) return null;
    const selectedStyle = getComputedStyle(selected);
    return {
      accentBar: selectedStyle.boxShadow,
      selectedBg: selectedStyle.backgroundColor,
      surface: getComputedStyle(wrap).backgroundColor,
      unselectedBg: getComputedStyle(unselected).backgroundColor,
    };
  });

  console.log("[table-selected]", states);

  expect(states).not.toBeNull();
  const dl = deltaL(
    compositeOver(states!.selectedBg, states!.surface),
    compositeOver(states!.unselectedBg, states!.surface),
  );
  expect(
    dl,
    `selected row must differ from unselected by ≥ ${SELECTED_DL}`,
  ).toBeGreaterThanOrEqual(SELECTED_DL);
  expect(states!.accentBar).toContain("inset");
});

test("selected sticky column stays opaque while horizontally scrolled", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./preview/data-table");
  const state = await page.evaluate(() => {
    const wrap = document.querySelector(".pl-c-table-wrap") as HTMLElement;
    wrap.scrollLeft = 260;
    const sticky = document.querySelector(
      ".pl-c-table tbody tr[aria-selected='true'] .pl-c-table__sticky-col",
    ) as HTMLElement;
    return {
      background: getComputedStyle(sticky).backgroundColor,
      scrollLeft: wrap.scrollLeft,
    };
  });

  expect(state.scrollLeft).toBeGreaterThan(0);
  expect(state.background).not.toContain("/");
  expect(state.background).not.toMatch(/rgba?\([^)]*,\s*0?\.\d+\)/);
  expect(state.background).not.toBe("transparent");
});

test("sticky header has an opaque background", async ({ page }) => {
  await page.goto("./preview/data-table");
  const bg = await page.evaluate(() => {
    const th = document.querySelector(".pl-c-table th") as HTMLElement;
    return getComputedStyle(th).backgroundColor;
  });
  console.log(`[table] header bg=${bg}`);
  // Must be opaque: scrolling rows would show through a transparent header.
  expect(bg, "header bg must not be transparent").not.toMatch(
    /rgba?\([^)]*,\s*0\s*\)/,
  );
  expect(bg, "header bg must not be transparent").not.toBe("transparent");
});

test("collapsed detail rows do not expose detail content", async ({ page }) => {
  await page.goto("./preview/data-table");
  // Visibility switches after the collapse transition, which can still be
  // settling when the page load event fires. Measure the final hidden state.
  for (const content of await page
    .locator(
      ".pl-c-table__detail:not([open]):not([data-open]) .pl-c-table__detail-content",
    )
    .all()) {
    await expect(content).toHaveCSS("visibility", "hidden");
  }
  const metrics = await page.evaluate(() =>
    [
      ...document.querySelectorAll(
        ".pl-c-table__detail:not([open]):not([data-open])",
      ),
    ].map((row) => {
      const inner = row.querySelector(
        ".pl-c-table__detail-inner",
      ) as HTMLElement;
      const content = row.querySelector(
        ".pl-c-table__detail-content",
      ) as HTMLElement;
      const innerRect = inner.getBoundingClientRect();
      const contentRect = content.getBoundingClientRect();
      const contentStyle = getComputedStyle(content);
      const child = content.firstElementChild as HTMLElement;
      const childStyle = getComputedStyle(child);
      return {
        childVisibility: childStyle.visibility,
        contentHeight: contentRect.height,
        contentVisibility: contentStyle.visibility,
        innerHeight: innerRect.height,
        paddingBlockEnd: contentStyle.paddingBlockEnd,
        paddingBlockStart: contentStyle.paddingBlockStart,
      };
    }),
  );

  expect(
    metrics,
    "preview should include collapsed detail rows",
  ).not.toHaveLength(0);
  for (const metric of metrics) {
    expect(metric.innerHeight).toBe(0);
    expect(metric.contentHeight).toBe(0);
    expect(metric.contentVisibility).toBe("hidden");
    expect(metric.childVisibility).toBe("hidden");
    expect(metric.paddingBlockStart).toBe("0px");
    expect(metric.paddingBlockEnd).toBe("0px");
  }
});

test("keyboard focus follows the row and frozen cell without selecting it", async ({
  page,
}) => {
  await page.goto("./preview/data-table");
  const row = page
    .locator(".pl-c-table tbody tr:has(input[type=checkbox])")
    .nth(1);
  const sticky = row.locator(".pl-c-table__sticky-col");
  const fills = () =>
    Promise.all(
      [row, sticky].map((el) =>
        el.evaluate((node) => getComputedStyle(node).backgroundColor),
      ),
    );
  await page.emulateMedia({ reducedMotion: "reduce" });
  const initial = await fills();
  await row.hover();
  await row.evaluate((el) =>
    Promise.all(
      el
        .getAnimations({ subtree: true })
        .map((animation) => animation.finished),
    ),
  );
  const hover = await fills();
  await page.mouse.move(0, 0);
  await page.keyboard.press("Tab");
  await row.getByRole("checkbox").focus();
  await expect.poll(fills).toEqual(hover);
  expect(hover[0]).not.toEqual(initial[0]);
  expect(hover[1]).not.toEqual(initial[1]);
  await expect(row).not.toHaveAttribute("aria-selected", "true");
});

test("narrow inbox keeps dates visible and wraps long identifiers", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("./preview/app-inbox");
  const wrap = page.locator(".pl-c-table-wrap");
  await wrap.evaluate((node) => {
    node.setAttribute("data-overflow", "truncate");
    node.querySelector("tbody strong")!.textContent = "x".repeat(100);
  });
  const cell = wrap.locator("tbody td").first();
  await expect(cell).toHaveCSS("white-space", "normal");
  await expect(cell).toHaveCSS("overflow", "visible");
  expect(
    await wrap.evaluate((el) => el.scrollWidth - el.clientWidth),
  ).toBeLessThanOrEqual(1);
});

for (const [preview, name, width, dir] of [
  ["app-siem", "Alert queue", 1440, "ltr"],
  ["app-dense", "Orders", 390, "rtl"],
] as const) {
  test(`${preview} indicates only the edges with hidden columns`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`./preview/${preview}`);
    const wrap = page.getByRole("region", { name, exact: true });
    await wrap.evaluate((node, direction) => {
      node.setAttribute("dir", direction);
    }, dir);
    const mask = () =>
      wrap.evaluate((node) => getComputedStyle(node).maskImage);
    const offset = () => wrap.evaluate((node) => Math.abs(node.scrollLeft));
    const range = await wrap.evaluate(
      (node) => node.scrollWidth - node.clientWidth,
    );
    expect(range).toBeGreaterThan(10);
    await expect.poll(mask).toContain("linear-gradient");
    const start = await mask();
    await wrap.focus();
    await page.keyboard.press(dir === "ltr" ? "ArrowRight" : "ArrowLeft");
    await expect.poll(offset).toBeGreaterThan(0);
    await wrap.evaluate((node) => {
      node.scrollLeft =
        (node.scrollWidth - node.clientWidth) *
        (node.getAttribute("dir") === "rtl" ? -0.5 : 0.5);
    });
    await expect.poll(mask).not.toBe(start);
    const middle = await mask();
    expect(middle).toContain("linear-gradient");
    await wrap.evaluate((node) => {
      node.scrollLeft =
        node.getAttribute("dir") === "rtl"
          ? -node.scrollWidth
          : node.scrollWidth;
    });
    // The two integer widths can round independently of the scroll offset.
    await expect
      .poll(async () => Math.abs(range - (await offset())))
      .toBeLessThanOrEqual(1);
    await expect.poll(mask).not.toBe(middle);
    expect(await mask()).toContain("linear-gradient");
    expect(await mask()).not.toBe(start);
    await page.emulateMedia({ forcedColors: "active" });
    await expect(wrap).toHaveCSS("mask-image", "none");
  });
}

test("table edges clear when all columns fit", async ({ page }) => {
  await page.goto("./preview/data-table");
  const wrap = page.locator(".pl-c-table-wrap").first();
  await wrap.evaluate((node) => {
    node.style.inlineSize = "20rem";
  });
  await expect(wrap).toHaveCSS("mask-image", /linear-gradient/);
  await wrap.evaluate((node) => {
    node.style.inlineSize = "100rem";
  });
  await expect(wrap).toHaveCSS("mask-image", "none");
});

test("toolbar groups tighten with the pane at a fixed viewport", async ({
  page,
}) => {
  await page.goto("./preview/toolbar");
  const toolbar = page.locator(".pl-c-toolbar").first();
  const gapAt = (width: string) =>
    toolbar.evaluate((node, size) => {
      node.style.inlineSize = size;
      return Number.parseFloat(
        getComputedStyle(node.querySelector(".pl-c-toolbar__group")!).columnGap,
      );
    }, width);
  const wide = await gapAt("48rem");
  expect(await gapAt("22rem")).toBeLessThan(wide);
});

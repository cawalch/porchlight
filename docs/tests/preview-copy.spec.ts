import { expect, test } from "@playwright/test";

test.use({ permissions: ["clipboard-read", "clipboard-write"] });

test("preview toolbar copies framework markup to the clipboard", async ({
  page,
}) => {
  await page.goto("./preview/app-dashboard");

  const copy = page.getByRole("button", { name: "Copy HTML" });
  await expect(copy).toBeVisible();
  await copy.click();

  await expect(page.getByRole("status")).toHaveText(/copied/i);
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toContain("pl-l-app-shell");
  expect(copied).not.toContain("pl-preview-toolbar");
});

test("preview controls reflect URL overrides and preserve them across density changes", async ({
  page,
}) => {
  await page.goto("./preview/app-dashboard/?theme=dark&palette=slate");
  await expect(page.locator('[data-control="theme"]')).toHaveValue("dark");
  await expect(page.locator('[data-control="palette"]')).toHaveValue("slate");
  await page.locator('[data-control="density"]').selectOption("comfortable");
  await expect(page.locator("html")).toHaveAttribute("data-pl-theme", "dark");
  await expect(page.locator("html")).toHaveAttribute(
    "data-pl-palette",
    "slate",
  );
  await expect(page.locator("html")).toHaveAttribute(
    "data-pl-density",
    "comfortable",
  );
});

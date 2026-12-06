import { test, expect } from "@playwright/test";

test("cards have a boundary and can opt into elevation", async ({ page }) => {
  await page.goto("./preview/card");
  const card = page.locator(".pl-c-card").first();
  await expect(card).toHaveCSS("border-top-style", "solid");
  await expect(card).toHaveCSS("box-shadow", "none");
  await card.evaluate((el) => el.setAttribute("data-elevated", ""));
  await expect(card).not.toHaveCSS("box-shadow", "none");
});

test("interactive cards show hover and keyboard focus without moving", async ({
  page,
}) => {
  await page.goto("./preview/card");
  const card = page.locator("a.pl-c-card").first();
  await card.scrollIntoViewIfNeeded();
  const before = await card.boundingBox();
  await card.hover();
  await expect(card).toHaveCSS("outline-style", "solid");
  expect(await card.boundingBox()).toEqual(before);
  await card.focus();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  await expect(card).toBeFocused();
  await expect(card).not.toHaveCSS("box-shadow", "none");
});

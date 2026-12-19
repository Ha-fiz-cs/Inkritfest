import { test, expect } from "@playwright/test";

test("configured links open a separate tab and expire", async ({
  page,
  context,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.setFixedTime(new Date("2026-12-19T03:00Z"));
  // Replace the first blank URL in the test browser only. No registration service receives a request.
  const sample = "https://example.org/test-registration";
  await page.route("**/assets/index-*.js", async (route) => {
    const response = await route.fetch();
    const body = (await response.text()).replace(
      'registrationUrl:""',
      'registrationUrl:"' + sample + '"',
    );
    await route.fulfill({ response, body });
  });
  await context.route(sample, (route) =>
    route.fulfill({ body: "Test registration" }),
  );
  await page.goto("/");
  const card = page.locator("#hackathon");
  for (const link of [card.locator("a"), page.locator("dialog a.solid")]) {
    await expect(link).toHaveAttribute("href", sample);
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    await expect(link).toHaveAttribute("target", "_blank");
    const next = page.waitForEvent("popup");
    await link.click();
    const popup = await next;
    await expect(popup).toHaveURL(sample);
    await popup.close();
    if (!(await page.locator("dialog").count()))
      await card.locator(".details").click();
  }
  await page.clock.setFixedTime(new Date("2027-02-04T18:30Z"));
  await page.evaluate(() =>
    document.dispatchEvent(new Event("visibilitychange")),
  );
  await expect(page.locator("dialog .pending")).toHaveText(
    "Registration Closed",
  );
  await expect(card.locator(".pending")).toHaveText("Registration Closed");
});

test("sound consent, motion, navigation, prize and modal closing", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.addInitScript(() => {
    if (!localStorage.getItem("inkrit-sound"))
      localStorage.setItem("inkrit-sound", "off");
  });
  await page.goto("/");
  await expect(page.locator(".sound")).toHaveAttribute("aria-pressed", "false");
  await page.locator(".sound").click();
  await expect(page.locator(".sound")).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Escape");
  await page.reload();
  await expect(page.locator(".sound")).toHaveAttribute("aria-pressed", "true");
  await page.locator(".register").click();
  await expect(page.locator("#events h2")).toBeInViewport();
  await expect(page.locator(".amount")).toHaveClass(/shine/);
  await expect(page.locator(".amount")).toHaveText("₹60,000");
  await page.locator(".details").first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(errors).toEqual([]);
});

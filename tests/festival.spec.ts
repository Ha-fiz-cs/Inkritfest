import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("intro expires once per session, handles blocked audio, Escape and deep links", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "AudioContext", {
      value: class {
        constructor() {
          throw new DOMException("Blocked", "NotAllowedError");
        }
      },
    });
  });
  await page.goto("/");
  const intro = page.locator(".intro");
  await expect(intro).toHaveCount(1);
  await expect(page.locator(".sound")).toHaveAttribute("aria-pressed", "false");
  await page.waitForTimeout(3200);
  await expect(intro).toHaveCount(1);
  await expect(intro).toHaveCount(0, { timeout: 900 });
  await page.reload();
  await expect(intro).toHaveCount(0);
  await page.evaluate(() => sessionStorage.clear());
  await page.goto("/?deep#hackathon");
  await expect(intro).toHaveCount(0);
  await expect(page.locator("#hackathon")).toBeInViewport();
  await page.goto("/");
  await expect(intro).toHaveCount(1);
  await page.keyboard.press("Escape");
  await expect(intro).toHaveCount(0);
});

test.describe("static fallback", () => {
  test.use({ reducedMotion: "reduce" });
  test("IST boundaries, three-digit day counter and closed registration", async ({
    page,
  }) => {
    await page.clock.setFixedTime(new Date("2026-10-01T03:30:00Z"));
    await page.goto("/");
    await expect(page.locator(".intro")).toHaveCount(0);
    const digits = page.locator('[role="timer"] strong');
    await expect(digits).toHaveText(["125", "00", "00", "00"]);
    for (const [instant, expected] of [
      ["2027-02-03T03:29:59Z", "01"],
      ["2027-02-03T03:30:00Z", "INKRIT 5.0 IS LIVE"],
      ["2027-02-04T18:29:59Z", "INKRIT 5.0 IS LIVE"],
      ["2027-02-04T18:30:00Z", "THANK YOU FOR BEING PART OF INKRIT 5.0"],
    ]) {
      await page.clock.setFixedTime(new Date(instant));
      await page.evaluate(() =>
        document.dispatchEvent(new Event("visibilitychange")),
      );
      await expect(
        expected === "01" ? digits.last() : page.locator(".status"),
      ).toHaveText(expected);
    }
    await expect(page.locator(".pending").first()).toHaveText(
      "Registration Closed",
    );
  });

  test("all cards, dialogs, focus, amounts, links and assets", async ({
    page,
    request,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await page.clock.setFixedTime(new Date("2026-12-19T03:00Z"));
    await page.goto("/");
    await expect(page.locator(".amount")).toHaveText("₹60,000");
    await expect(page.locator(".stats dd").last()).toHaveText("₹60K");
    await expect(page.locator("meta[name=description]")).toHaveAttribute(
      "content",
      /₹60,000\./,
    );
    const cards = page.locator("article");
    await expect(cards).toHaveCount(8);
    const names = [
      "Hackathon",
      "Ideathon",
      "Debugging",
      "Prompting",
      "Escape Room",
      "5's Football",
      "Treasure Hunt",
      "E-Sports",
    ];
    const amounts = [
      "20,000",
      "7,000",
      "5,000",
      "5,000",
      "5,000",
      "4,000",
      "4,000",
      "3,000",
    ];
    const fees = [800, 400, 200, 200, 200, 350, 400, 100];
    for (let i = 0; i < 8; i++) {
      const card = cards.nth(i);
      await expect(card.locator("h4")).toHaveText(names[i]);
      await expect(card.locator(".pending")).toBeDisabled();
      await expect(card.locator(".pending")).toHaveText(
        "Registration Opening Soon",
      );
      const trigger = card.locator(".details");
      await trigger.click();
      const modal = page.getByRole("dialog");
      await expect(modal).toHaveAccessibleName(names[i] + " details");
      await expect(modal.locator(".pending")).toBeDisabled();
      for (const container of [card, modal])
        await expect(container.locator("dd")).toHaveText([
          "₹" + amounts[i],
          "₹" + fees[i],
        ]);
      const guide = modal.locator(".guide-link");
      const id = await card.getAttribute("id");
      await expect(guide).toHaveAttribute(
        "href",
        "/assets/guidelines/" + id + ".pdf",
      );
      await expect(modal.locator(".guidelines h5")).toHaveCount(4);
      await expect(modal.locator(".event-facts")).toContainText("First prize");
      await expect(modal).toContainText("Team size");
      const downloads = page.waitForEvent("download");
      await guide.click();
      const file = await downloads;
      expect(await file.failure()).toBeNull();
      expect(file.suggestedFilename()).toBe(
        "INKRIT-5.0-" + id + "-guidelines.pdf",
      );
      await guide.focus();
      await page.keyboard.press("Tab");
      await expect(modal.locator(".close")).toBeFocused();
      if (i % 2) await page.keyboard.press("Escape");
      else await modal.locator(".close").click();
      await expect(trigger).toBeFocused();
    }
    await expect(page.locator("#faculty a,#faculty button")).toHaveCount(0);
    await expect(page.locator("#faculty span")).toHaveText([
      "+91 98472 39388",
      "+91 88485 72176",
      "+91 94964 17899",
    ]);
    const phones = [
      "8590570543",
      "9656871927",
      "9745457037",
      "8848315378",
      "9061084748",
    ];
    for (const [i, phone] of phones.entries()) {
      const row = page.locator("#students .person").nth(i);
      await expect(row.locator("a").first()).toHaveAttribute(
        "href",
        "tel:+91" + phone,
      );
      await expect(row.locator("a").last()).toHaveAttribute(
        "href",
        "https://wa.me/91" +
          phone +
          "?text=" +
          encodeURIComponent(
            "Hello, I would like to know more about INKRIT 5.0.",
          ),
      );
    }
    await expect(page.locator("#venue address")).toContainText(
      "Silver Jubilee Block",
    );
    for (const selector of [
      "#venue a",
      ".hero-foot a:first-child",
      "footer a[href*='google.com/maps']",
    ]) {
      const href = new URL(
        (await page.locator(selector).getAttribute("href"))!,
      );
      expect(href.origin).toBe("https://www.google.com");
      expect(href.searchParams.get("api")).toBe("1");
      const directions = selector === "#venue a";
      expect(href.pathname).toBe(directions ? "/maps/dir/" : "/maps/search/");
      expect(
        href.searchParams.get(directions ? "destination" : "query"),
      ).toContain("MES College Marampally");
    }
    await expect(page.locator("#venue a")).toHaveAttribute("target", "_blank");
    await expect(
      page.locator("#gallery,nav [href='#gallery'],a[download]"),
    ).toHaveCount(0);
    await page.getByRole("tab").last().click();
    await expect(page.getByRole("tabpanel")).toContainText(
      "The official schedule will be announced soon.",
    );
    await page.locator("summary").first().click();
    await expect(page.locator("details[open]")).toHaveCount(1);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(Array.from(document.images, (img) => img.decode()));
    });
    expect(
      await page.evaluate(() => Array.from(document.fonts, (f) => f.status)),
    ).not.toContain("error");
    for (const file of [
      "robots.txt",
      "sitemap.xml",
      "assets/share.jpg",
      "assets/favicon.png",
      "images/mobile.webp",
      "images/gateway.webp",
    ]) {
      const res = await request.get("/" + file);
      expect(res.ok()).toBeTruthy();
      expect(res.headers()["content-type"]).not.toContain("text/html");
    }
    expect(errors).toEqual([]);
  });
  test("portrait, desktop and landscape layouts", async ({ page }) => {
    await page.clock.setFixedTime(new Date("2026-10-01T03:30:00Z"));
    await page.goto("/");
    for (const [width, height] of [
      [320, 568],
      [360, 640],
      [375, 667],
      [390, 844],
      [412, 892],
      [430, 932],
      [768, 1024],
      [1024, 768],
      [1366, 768],
      [1440, 900],
      [1920, 1080],
      [844, 390],
      [568, 320],
    ]) {
      await page.setViewportSize({ width, height });
      await page.evaluate(() => document.fonts.ready);
      const metrics = await page.evaluate(() => {
        const box = (selector: string) =>
          document.querySelector(selector)!.getBoundingClientRect();
        const numbers = Array.from(
          document.querySelectorAll(".countdown strong"),
          (n) => n.getBoundingClientRect(),
        );
        return {
          overflow: document.documentElement.scrollWidth - innerWidth,
          top: box(".institution").top - box("header").bottom,
          bottom: box(".hero-info .actions").bottom,
          overlap: numbers.some((n, i) => i && n.left < numbers[i - 1].right),
          clipped: Array.from(document.querySelectorAll("h1,h2,h3,h4,.event"))
            .filter((n) => n.scrollWidth > n.clientWidth + 2)
            .map((n) => n.tagName),
        };
      });
      expect.soft(metrics.overflow, String(width)).toBe(0);
      expect.soft(metrics.top, String(width)).toBeGreaterThanOrEqual(-2);
      expect.soft(metrics.bottom, String(width)).toBeLessThanOrEqual(height);
      expect.soft(metrics.overlap, String(width)).toBe(false);
      expect.soft(metrics.clipped, String(width)).toEqual([]);
      const clearance = await page.evaluate(() => {
        const img = document
          .querySelector("header .brand img")!
          .getBoundingClientRect();
        const control = document
          .querySelector(".sound")!
          .getBoundingClientRect();
        return control.left - img.right;
      });
      expect
        .soft(clearance, "Logo clearance at " + width)
        .toBeGreaterThanOrEqual(0);
    }
    await page.setViewportSize({ width: 360, height: 640 });
    await page.locator(".burger").click();
    await page.locator("nav [href='#events']").click();
    await expect(page.locator("nav")).toBeHidden();
    await page.locator(".details").first().click();
    await expect(page.locator("dialog .close")).toBeInViewport();
  });
  test("automated accessibility scan", async ({ page }) => {
    await page.goto("/");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(
      results.violations.map((v) => [
        v.id,
        v.nodes.slice(0, 4).map((n) => n.target),
      ]),
    ).toEqual([]);
  });
});

import { test, expect } from "@playwright/test";
test("globe stays still in reduced motion and responds to dragging", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const globe = page.locator(".sphere canvas");
  await expect(globe).toHaveAttribute("data-rotation", /./, { timeout: 15000 });
  const box = (await globe.boundingBox())!;
  const before = await globe.screenshot();
  await page.waitForTimeout(500);
  expect(before.equals(await globe.screenshot())).toBe(true);
  await page.mouse.move(box.x + box.width * 0.45, box.y + box.height * 0.5);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.8, box.y + box.height * 0.6, {
    steps: 8,
  });
  await page.mouse.up();
  await page.mouse.move(0, 0);
  await page.waitForTimeout(600);
  expect(before.equals(await globe.screenshot())).toBe(false);
});
test("navigation, download, projects, terminal, draft", async ({ page: p }) => {
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await p.goto("/");
  const file = p.waitForEvent("download");
  await p.locator("header .btn").click();
  expect((await file).suggestedFilename()).toContain(".pdf");
  await p.getByText("Explore My Work").click();
  await expect(p.locator("#projects")).toBeInViewport();
  await p.waitForTimeout(1300);
  await p.locator(".screen img").first().click({ force: true });
  await expect(p.getByRole("dialog")).toBeVisible();
  await p.getByText("Mobile", { exact: true }).click();
  await expect(p.locator(".preview")).toHaveAttribute("src", "/0-1.webp");
  for (let i = 1; i <= 5; i++) {
    await p.getByLabel("Next project").click();
    await expect(p.locator(".preview")).toHaveAttribute(
      "src",
      "/" + (i % 5) + "-0.webp",
    );
  }
  await p.keyboard.press("Escape");
  await expect(p.getByRole("dialog")).toHaveCount(0);
  await p.getByLabel("Enter a command").fill("ping");
  await p.keyboard.press("Enter");
  await expect(p.locator(".log")).toContainText("pong");
  await p.getByText("Open email draft").click();
  await expect(p.locator("[role=alert]").first()).toBeVisible();
  for (const [k, v] of Object.entries({
    name: "Ada",
    email: "a@example.com",
    subject: "React",
    message: "A sample message",
  }))
    await p.locator("[name=" + k + "]").fill(v);
  expect(errors).toEqual([]);
  await p.getByText("Open email draft").click();
  await expect(p.locator("#contact [role=status]")).toContainText(
    "Send the draft",
  );
});
test("mobile touch rotates a real globe", async ({ browser }) => {
  const p = await browser.newPage({
    hasTouch: true,
    isMobile: true,
    viewport: { width: 390, height: 844 },
  });
  await p.goto("/");
  const globe = p.locator(".sphere canvas");
  await expect(globe).toHaveAttribute("data-rotation", /./, { timeout: 15000 });
  await globe.evaluate((e) => e.scrollIntoView({ block: "center" }));
  const box = (await globe.boundingBox())!;
  const cdp = await p.context().newCDPSession(p);
  const read = async () => Number(await globe.getAttribute("data-rotation"));
  const start = await read();
  await p.waitForTimeout(600);
  expect(await read()).not.toEqual(start);
  for (const offset of [0, 40, 90, 120])
    await cdp.send("Input.dispatchTouchEvent", {
      type: offset ? "touchMove" : "touchStart",
      touchPoints: [{ x: box.x + 70 + offset, y: box.y + 100 }],
    });
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  await p.waitForTimeout(500);
  expect(Math.abs((await read()) - start)).toBeGreaterThan(0.3);
  await p.getByLabel("Menu").click();
  await p.locator("nav a").nth(3).tap();
  await expect(p.locator("#projects")).toBeInViewport();
  await p.waitForTimeout(1300);
  await p.locator(".case").first().tap();
  await expect(p.getByRole("dialog")).toBeVisible();
  await p.close();
});
test("static fallback and narrow layouts", async ({ page: p }) => {
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      id: string,
    ) {
      return id.startsWith("webgl") ? null : get.call(this, id);
    } as typeof get;
  });
  await p.goto("/");
  for (const width of [320, 390, 768, 820, 1024, 1440]) {
    await p.setViewportSize({ width, height: 850 });
    await p.waitForTimeout(300);
    expect(await p.evaluate(() => document.body.scrollWidth)).toBe(width);
  }
  await expect(p.locator(".sphere canvas")).toHaveCount(0);
  await expect(p.locator(".planet")).toHaveCSS(
    "background-image",
    /globe.webp/,
  );
  const rain = () =>
    p.locator(".rain").evaluate((el) => (el as HTMLCanvasElement).toDataURL());
  const before = await rain();
  await p.waitForTimeout(500);
  expect((await rain()) === before).toBeTruthy();
});

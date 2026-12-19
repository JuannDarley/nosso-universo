import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await browser.newPage();
  const errors = [];
  p.on("pageerror", (e) => {
    errors.push(e);
    console.log(e);
  });
  p.setDefaultTimeout(6000);
  await p.goto("http://127.0.0.1:4173");
  await p.waitForTimeout(2400);
  await p.screenshot({ path: "/tmp/intro.png" });
  await p.setViewportSize({ width: 390, height: 844 });
  await p.screenshot({ path: "/tmp/mobile.png" });
  await p.click(".cta");
  await p.waitForTimeout(2800);
  await p.screenshot({ path: "/tmp/earth.png" });
  const visit = async (name) => {
    const target = p.locator("nav").getByRole("button", { name, exact: true });
    if (await target.isVisible()) await target.click();
    else {
      await p.locator("nav .more").click();
      await p
        .locator(".explore")
        .getByRole("button", { name, exact: true })
        .click();
    }
    await p.waitForFunction(
      (label) =>
        document.querySelector("nav [aria-current]")?.textContent === label,
      name,
    );
  };
  await visit("Tempo");
  await p.waitForSelector("strong");
  await visit("Cartas");
  await p.click(".letters button");
  await p.waitForSelector("dialog");
  await p.click(".close");
  await visit("Memórias");
  await p.click(".choices button");
  await p.click(".close");
  await visit("Abra quando");
  await p.click(".choices button");
  await p.click(".close");
  await visit("Música");
  await p.getByText(/adicionada/).waitFor();
  await visit("Hoje");
  await p.route("**/nossa-musica.mp3", (r) =>
    r.fulfill({
      contentType: "audio/mpeg",
      body: execFileSync("ffmpeg", [
        "-loglevel",
        "error",
        "-f",
        "lavfi",
        "-i",
        "sine=duration=6",
        "-f",
        "mp3",
        "pipe:1",
      ]),
    }),
  );
  await visit("Música");
  await p.click("[aria-label=Reproduzir]");
  await p.waitForFunction(
    () => document.querySelector("audio").currentTime > 0.1,
  );
  await p.click("[aria-label=Pausar]");
  await visit("Hoje");
  await visit("Encontro");
  assert.equal(await p.locator(".clock").count(), 0);
  await visit("Para você");
  await p.waitForSelector(".end");
  await p.setViewportSize({ width: 1280, height: 800 });
  assert.equal(await p.locator("nav button:visible").count(), 9);
  await visit("Cartas");
  await visit("Mundo");
  assert.deepEqual(errors, []);
  console.log("OK");
} finally {
  await browser.close();
}

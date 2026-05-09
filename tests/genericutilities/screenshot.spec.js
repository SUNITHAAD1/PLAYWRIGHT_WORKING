export async function takeScreenshot(page, name) {
  await page.screenshot({ path: `screenshots/${name}.png` });
}

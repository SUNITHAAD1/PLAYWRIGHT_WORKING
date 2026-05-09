export async function waitForSeconds(page, seconds) {
  await page.waitForTimeout(seconds * 1000);
}

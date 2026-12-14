async function handleInitialPopup(page) {

  try {
    // Wait a bit for popup to appear
    await page.waitForTimeout(3000);

    // Press ESC (most reliable)
    await page.keyboard.press('Escape');

    // Optional: click anywhere safe
    await page.mouse.click(10, 10);

  } catch (e) {
    console.log("No popup appeared");
  }
}
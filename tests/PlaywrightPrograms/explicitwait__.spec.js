import {test} from "@playwright/test"
//test.use({actionTimeout:5000})    // all test 
test.only("EXPLICIT WAIT ",async({page})=>{

    await page.goto("https://demo.nopcommerce.com/login")
      await page.waitForSelector("//button[text()='Log in']")
    await page.locator("//button[text()='Log in']").click()
    /*
    await page.locator("//input[@id='Email']").fill("sunitha")
    await page.locator("//input[@id='Password']").waitFor({state:'attached',timout:2000}).fill("Naidu")
    await page.locator("//button[text()='Log in']")
*/
})
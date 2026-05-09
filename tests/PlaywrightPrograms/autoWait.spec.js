
import {test} from "@playwright/test"
//test.use({actionTimeout:5000})    // all test 
test.only("autoWait - locator level",async({page})=>{

    await page.goto("https://practicetestautomation.com/practice-test-login/")
    page.setDefaultTimeout(100)
    await page.locator("//input[@id='username']").fill("student")
    await page.locator("//input[@id='password']").fill("Password123")
    await page.locator("//button[@id='submit']").click({timeout:2000})
    await expect(page.locator("//button[@id='submit']")).toBeEnabled()
})
test("autoWait test level",async({page})=>{
    
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await page.locator("//input[@id='username']").fill("student")
    await page.locator("//input[@id='password']").fill("Password123")

    await page.locator("//button[@id='submit']").click()



})
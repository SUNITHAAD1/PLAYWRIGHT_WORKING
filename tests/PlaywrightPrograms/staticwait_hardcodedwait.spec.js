import {test} from "@playwright/test"
//test.use({actionTimeout:5000})    // all test 
test.only("HARD CODED WAIT ",async({page})=>{

    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await page.waitForTimeout(10000)         
    await page.locator("//input[@id='username']").fill("student")
    await page.waitForTimeout(10000)
    await page.locator("//input[@id='password']").fill("Password123")
    await page.waitForTimeout(10000)
    await page.locator("//button[@id='submit']").click()

    /* 
    static wait / Hard coded wait
    It is exclusively wait for mentioned time 
    A Hard coded wait is to pause test execution for a fixed period of time, regardless
    of whether the application is ready or not.

    Disadv of Hard coded wait
    1.It is dead wait, after finding element also it will wait explicitly.
    2. Auto suggestions consumes more time to load, if it is not loaded within time again failure
    3. Inconsistency of script execution
    
    */
})

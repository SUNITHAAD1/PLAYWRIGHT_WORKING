import {test} from "@playwright/test"


test("AllTextContents and all methods working",async({page})=>{
    page.on("dialog",dialog=>dialog.dismiss)
    await page.goto("https://www.flipkart.com/")
    await page.locator("//div[text()='Electronics']").click()    
    let allTExtContents=await page.locator("//div[@class='css-g5y9jx']").allTextContents()
    await console.log(allTExtContents)
   await expect('mobiles').toContain(allTExtContents)
      
})

test("dummy",async({page})=>{
console.log("dummy file executed");

})
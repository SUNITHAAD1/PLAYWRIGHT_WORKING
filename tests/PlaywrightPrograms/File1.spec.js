import {test} from "@playwright/test"
test("welcome to playwright",async({page})=>{
    await page.goto("https://www.google.com") 
    console.log("Test1")
})
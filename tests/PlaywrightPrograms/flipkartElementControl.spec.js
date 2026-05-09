import {test} from "@playwright/test"
import { log } from "console"
test("Flipkart - Element control operations",async({page})=>{
    await page.goto("https://www.flipkart.com/")
    await page.locator("//a[@href='/mobile-phone-ab-at-store']").click()
     await page.locator("//div[text()='iPhone ']").waitFor()
     
    let a=await page.locator("//div[text()='iPhone ']").all()
   
    console.log(a);  
/*
   console.log("PARTICULAR ELEMENTS...");
    page.locator("//a[@href='/mobile-phone-ab-at-store']").first()
    page.locator("//a[@href='/mobile-phone-ab-at-store']").nth(5)
    page.locator("//a[@href='/mobile-phone-ab-at-store']").last()
    console.log();  
*/


console.log("last line executed..");

})
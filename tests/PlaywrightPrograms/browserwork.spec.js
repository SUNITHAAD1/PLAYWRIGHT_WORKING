import {test} from "@playwright/test"
import {expect} from "@playwright/test"
test("Fixture -Page",async({page})=>{
    await page.goto("https://www.google.com/")
    console.log("page is opened from page fixture")
})

test("Fixture -Browser",async({browser})=>{
    let context=await browser.newContext()
    let page=await context.newPage()

     await page.goto("https://www.google.com/")

     console.log("page is opened from Browser Fixture")
})
test("Fixture -Page1",async({page})=>{
    await page.goto("https://www.google.com/")
    console.log("page is opened from page fixture")
})

test("Fixture -Browser2",async({browser})=>{
    let context=await browser.newContext()
    let page=await context.newPage()

     await page.goto("https://www.google.com/")

     console.log("page is opened from Browser Fixture")
})
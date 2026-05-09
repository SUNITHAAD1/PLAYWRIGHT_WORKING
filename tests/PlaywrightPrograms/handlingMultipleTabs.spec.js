import {expect, test} from "@playwright/test"

test("Multiple tabs- flipkart - amazon--", async({browser})=>{
let context=await browser.newContext()
let page1=await context.newPage()
await page1.goto("https://www.flipkart.com/")
//page1.setDefaultTimeout(3000)
let page2=await context.newPage()
await page2.goto("https://www.amazon.com/")


})

test("Handling Multiple tabs", async({browser})=>{
let context=await browser.newContext()
let page=await context.newPage()
await page.goto("https://www.flipkart.com/search?q=shoes&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=on&as=off")
let [promiseArray]=await Promise.all( [
        page.waitForEvent('popup'),
        page.click("(//img[@class='MZeksS'])[1]")
    ])
console.log(promiseArray.url());
})
/*
test("red bus",async({browser})=>{
let context=await browser.newContext()
let p=await context.newPage()
await p.goto("https://www.redbus.in/")
let [pagearray]=await Promise.all([
                        page.waitForEvent('popup'),
                        page.click("//a[text()='Contact us']")
                            ])
})
*/

test.only("Multiple tabs-DEMOAPPS QSPIDER", async({browser})=>{
let context=await browser.newContext()
let page10=await context.newPage()
await page10.goto("https://demoapps.qspiders.com/ui/browser/multipleWindow?sublist=2",{waitUntil:'domcontentloaded'})
let [window2]=await Promise.all([
    page10.waitForEvent('popup'),
    page10.click("//button[text()='Shop Now']")
        ])
    await window2.locator("//button[text()='Add to Cart']").click();
    let title1=page10.title()
    await expect(window2.title).not.toBe(title1)
    
})


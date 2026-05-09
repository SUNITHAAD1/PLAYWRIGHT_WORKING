import {test} from "@playwright/test"
test("dropdown program ",async({page})=>{
await page.goto("https://www.google.com/")
await page.locator("textarea#APjFqb").fill("facebook")
await page.locator("//div[@class='pcTkSc']").first().waitFor()
let allOptions=await page.locator("//div[@class='pcTkSc']").allTextContents()
for(let t of allOptions)
{
    console.log(t)
}
})
test("dropdown program -demoapps",async({page})=>{
await page.goto("https://demoapps.qspiders.com/")
await page.locator("//p[text()='UI Testing Concepts']").click({clickcount:1})
await page.locator("//section[text()='Check Box']").click()
await page.locator("//input[@type='checkbox']").last().waitFor()
await page.locator("//input[@type='checkbox']").all()
await page.waitForTimeout(2000)
await console.log("last line executed......")
})

test("dropdown program - web table  -demoapps",async({page})=>{
await page.goto("https://demoapps.qspiders.com/")
await page.locator("//p[text()='UI Testing Concepts']").click({clickcount:1})
await page.locator("//section[text()='Web Table']").click()
let webtable=await page.locator("//th | //td").allTextContents()
for(let t of webtable)
{           console.log(t)              }
})
test.only("dropdown program - facebook day,month and year ",async({page})=>{
await page.goto("https://www.facebook.com/")
let url=page.url()
let title=page.title()
console.log(url);
console.log(title);
// await expect(url).toHaveURL
// await page.locator("//span[text()='Create new account']").click()
// await page.locator("//span[text()='Day']").click()
// let alldates=await page.locator("(//div[@class='x78zum5 xdt5ytf x1iyjqo2 x1n2onr6'])[2]").allTextContents()
// for(let d of alldates)
// {           console.log(d)           }
// console.log("last line executed.......")
// await page.locator("//span[text()='Month']").click()
// await page.locator("//span[text()='Year']").click()
})
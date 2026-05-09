import {test} from "@playwright/test"
import path from "path"

test("uplading single file - with direct path",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")
let a=20
await page.locator("#singleFileInput").setInputFiles("C:/Users/DELL/Desktop/PLAYWRIGHTFILES/Screenshot/uploadFiles/refile1.txt")
await page.getByText('Upload Single File').click()
await page.waitForTimeout(2000)
console.log(`last line executed.. variable a value is ${a}`);
})
test("uplading multiple file - with direct path",async({browser})=>{
 let context=await browser.newContext()
 let page=await context.newPage()
await page.goto("https://testautomationpractice.blogspot.com/")
let a=20
await page.locator("#multipleFilesInput").setInputFiles(["C:/Users/DELL/Desktop/PLAYWRIGHTFILES/Screenshot/uploadFiles/refile1.txt","C:/Users/DELL/Desktop/PLAYWRIGHTFILES/Screenshot/uploadFiles/read.xlsx"])
await page.getByText('Upload Multiple Files').click()
await page.waitForTimeout(2000)
console.log(`last line executed.- value of a is ${a}`)
})
test("uploading files with in directory",async({page,browser})=>{
await page.goto("https://testautomationpractice.blogspot.com/")
let a=20
await page.locator("#singleFileInput").setInputFiles(path.join(__dirname,"../../Screenshot/uploadFiles/read.xlsx"))
await page.getByText('Upload Single File').click()
await page.waitForTimeout(2000)
console.log(`last line executed.. variable a value is ${a}`);
})
test("uplading multiple file - with in directory",async({browser})=>{
 let context=await browser.newContext()
 let page=await context.newPage()
await page.goto("https://testautomationpractice.blogspot.com/")
let a=20
await page.locator("#multipleFilesInput").setInputFiles(path.join,(__dirname,"../Screenshot/uploadFiles"))
await page.getByText('Upload Multiple Files').click()
await page.waitForTimeout(2000)
console.log(`last line executed.- value of a is ${a}`)
})

test.only("uplading single file - with direct path  and clear files",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")
let a=20
await page.locator("#singleFileInput").setInputFiles("C:/Users/DELL/Desktop/PLAYWRIGHTFILES/Screenshot/uploadFiles/refile1.txt")
await page.waitForTimeout(2000)
await page.locator("#singleFileInput").setInputFiles([])
await page.waitForTimeout(2000)
console.log(`last line executed.. variable a value is ${a}`);
})
test.only("uplading multiple file - with direct path - and clear file",async({browser})=>{
 let context=await browser.newContext()
 let page=await context.newPage()
await page.goto("https://testautomationpractice.blogspot.com/")
let a=20
await page.locator("#multipleFilesInput").setInputFiles(["C:/Users/DELL/Desktop/PLAYWRIGHTFILES/Screenshot/uploadFiles/refile1.txt","C:/Users/DELL/Desktop/PLAYWRIGHTFILES/Screenshot/uploadFiles/read.xlsx"])
await page.waitForTimeout(2000)
await page.locator("#singleFileInput").setInputFiles([])
await page.waitForTimeout(2000)
console.log(`last line executed.- value of a is ${a}`)
})

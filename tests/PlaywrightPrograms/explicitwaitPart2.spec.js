import {test} from "@playwright/test"
/*
test("WAIT FOR NAVIGATION",async({page})=>{
await page.goto("https://www.amazon.in/");
await promise.all([
                    await page.waitForNavigation(),
                    await page.click("#nav-cart-count-container")
])
console.log("executed last line.....")
})
*/


/*
test("WAIT FOR LOAD STATE",async({page})=>{
await page.goto("https://www.amazon.in/");
await promise.all([
                    await page.waitForNavigation(),
                    await page.click("#nav-cart-count-container"),
                    await page.waitForLoadState('load',{state:'visible',timeout:3000})
                    
])
console.log("executed last line.....")
})
*/

/*
test("WAIT FOR EVENT",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0");
await page.fill("#writeArea","I am downloading the file....")
let [downloadFile]=await promise.all([ await page.waitForEvent("download"),
                                       await page.click("#downloadButton")  

])
console.log(downloadFile.path())
console.log("executed last line.....")
})
*/
/*
test("CUSTOM WAIT 1- WAITFORFUNCTION",async({page})=>{
await page.goto("https://www.amazon.in/")
await page.waitForFunction(()=>{return document.readyState==='loading'})
page.waitForTimeout({timeout:1000})
})
*/
test("CUSTOM WAIT 2- WAITFORFUNCTION",async({page})=>{
await page.goto("https://www.amazon.in/")
await page.locator("//div[@class='nav-search-field ']").fill("shoes")
await page.waitForFunction(()=>{let ele=document.querySelectorAll("nav-search-field ")
                                return ele.length>2
})

let autoSugg=await page.locator("//div[@class='nav-search-field ']").allTextContents()
console.log(autoSugg)

page.waitForTimeout({timeout:1000})
})


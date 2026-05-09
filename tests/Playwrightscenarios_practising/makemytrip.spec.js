import {test} from "@playwright/test"
test("Makemy trip",async({browser})=>{
    
let context=await browser.newContext()
let page=await context.newPage()
page.goto("https://www.makemytrip.com/")
// page.waitForURL(url:"https://www.makemytrip.com/")
// page.on("dialog",async(dialog)=>{
//             await dialog.dismiss();
// })
// let[page1]=await promise.all([
// page.waitForLoadState({state:"domcontentloaded"}),
// page.goto("https://www.makemytrip.com/")
// ])
// // let depaturedate=await page.locator("//div[@class='flt_fsw_inputBox dates inactiveWidget ']/..//p[@data-cy='departureDate']")
// // console.log(depaturedate.textContent);
// let depaturedate1=await page1.locator("//div[@class='flt_fsw_inputBox dates inactiveWidget ']/descendant::p[@data-cy='departureDate']")
// console.log(depaturedate1.textContent);


})
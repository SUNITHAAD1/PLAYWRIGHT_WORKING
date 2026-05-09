import {test} from "@playwright/test"
test.only("Basic Programs",async({page,browserName})=>{
/*
 await page.goto("https://qspiders.com/")
 console.log(page.title());
 console.log(page.url());
 console.log("============");
 await page.reload()
 await page.goForward("https://jspiders.com/")
 console.log(page.title());
 console.log(page.url());
 await page.goBack("https://qspiders.com/")
 await console.log(page.viewportSize())
 await page.setViewportSize({width:1000,height:500})
 await console.log(page.viewportSize())
*/
 await page.goto("https://www.facebook.com/")
console.log(browserName)
let time=new Date().getTime()
page.screenshot({path: `screenshot/ss${time}.png`});
/* await page.locator("//input[@name='email']").fill("sunitha260390@gmail.com")
let a=await page.locator("//input[@name='email']").inputValue()
await page.locator("//input[@name='pass']").fill(a)
await page.locator("//input[@name='pass']").clear()
page.locator("//span[text()='Create new account']").waitFor
console.log(await page.locator("//span[text()='Create new account']").isVisible())
console.log(await page.locator("//span[text()='Create new account']").isEnabled())
console.log(await page.locator("//span[text()='Create new account']").isDisabled())
console.log(await page.locator("//span[text()='Create new account']").isHidden())
//console.log(await page.locator("//span[text()='Create new account']").isChecked())

await page.locator("//span[text()='Create new account']").click()
await page.getByLabel("First name").fill("sunitha")
await page.getByLabel("Surname").fill("Naidu")


*/

console.log("last line executed");












})
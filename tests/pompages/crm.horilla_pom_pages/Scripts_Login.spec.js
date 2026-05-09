import {test} from "@playwright/test"
import testdata from "../crm.horilla_pom_pages/horillacrm.json"
import LoginHorrilla from "../crm.horilla_pom_pages/LoginHorrilla.page"
import Dashboard from "../crm.horilla_pom_pages/Dashboard.page"

test("HorillaCRM--Login",async({browser})=>{
let ipaddr=testdata.url;
let usn=testdata.username;
let pwd=testdata.password
let context=await browser.newContext()
let page=await context.newPage()

await page.goto(ipaddr)
console.log(ipaddr)
console.log(usn)
console.log(pwd)
let l=new LoginHorrilla(page)
await l.loginlogic(usn,pwd)

await Promise.all([
                    page.waitForLoadState('load')
                    ]);
let d =new Dashboard(page)
// let msg=await d.alertmsg.innerText()
// await console.log(msg)
// await expect(msg).toBe("Login successful.")
await d.home.click()
await page.goBack()
await d.sales.click()
await page.goBack()
await d.people.click()
await page.goBack()
await d.analytics.click()
await page.goBack()
await d.sechdule.click()
await page.goBack()
await d.myJobs.click()
await page.goBack()

await d.logoutmethod()
})
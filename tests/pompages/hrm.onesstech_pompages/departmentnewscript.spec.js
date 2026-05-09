import {test} from "@playwright/test"
import Loginp from "./Loginp"
import testdata from "../hrm.onesstech_pompages/Loginp"
test.only("Executing from Department page",async({browser})=>{
    let context=await browser.newContext()
    let page=await context.newPage()
    let ipaddress=testdata.url
    let usern=testdata.username
    let pwdn=testdata.password
    console.log(ipaddress)
    console.log(usern)
    console.log(pwdn)
    await page.goto(ipaddress)
    let l=new Loginp(page)        
    await l.loginoperationmethod(usern,pwdn)
    await page.goto("https://hrm.onesttech.com/dashboard")
    await page.locator("//a[@href='https://hrm.onesttech.com/hrm/department']").click()
    await page.locator(".btn-add").click()
    await page.getByPlaceholder("Title").fill("Department123")    





})

test("dummy",async({page})=>{
console.log("dummy file executed..");

})
import {test} from "@playwright/test"
import Loginp from "./Loginp"
import testdata from "../hrm.onesstech_pompages/onesstech.json"

test("clientt page",async({browser})=>{
let context=await browser.newContext()
let page=await context.newPage()
await page.goto("https://hrm.onesttech.com/admin/client")

let ipaddr=testdata.url;
let username1=testdata.username;
let passwordd=testdata.password;

let l=new Loginp(username1,passwordd)
await l.loginoperationmethod();
await page.goto("https://hrm.onesttech.com/admin/client")
await page.locator("//a[@href='https://hrm.onesttech.com/admin/client/create']").click()

let c=new clientpage()
await c.clientpagemethod()



})
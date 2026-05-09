import {test} from "@playwright/test"
import testdata from "./horillacrm.json"
import LoginHorrilla from "../crm.horilla_pom_pages/LoginHorrilla.page"
import Dashboard from "../crm.horilla_pom_pages/Dashboard.page"
import Sales from "../crm.horilla_pom_pages/Sales.page"
import CreateLead_NewPage from "../crm.horilla_pom_pages/CreateLead_NewPage.page"

test("HorillaCRM--CreateLeadPage",async({browser})=>{

let ipaddr=testdata.url
let usn=testdata.username
let pwd=testdata.password
let firstname1=testdata.firstname
let ln=testdata.lastname
let mob=testdata.contactnumber

//generating random number
let randomNo= Math.floor(Math.random()*1000)+1
console.log(`Random Number: ${randomNo}`)
let fn=firstname1+randomNo
let mail=fn+testdata.emailid_ending
let complete_emailid=mail; 
console.log(complete_emailid)

let context=await browser.newContext()
let page=await context.newPage()
await page.goto(ipaddr)

let l=new LoginHorrilla(page)
await l.loginlogic(usn,pwd)

await Promise.all([page.waitForLoadState('load') ]);
let d =new Dashboard(page)
await d.sales.click()

//await promise.all([page.waitForLoadState('load')]);
let s=new Sales(page)
await s.salesleadcreate_newbutton()

let c=new CreateLead_NewPage(page)
await c.new_leadCreateMethod(fn,ln,complete_emailid,mob)

})
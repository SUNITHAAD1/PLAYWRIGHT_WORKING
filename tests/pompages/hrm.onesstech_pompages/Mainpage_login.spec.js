import {test} from "@playwright/test"
import Loginp from "../hrm.onesstech_pompages/loginpage"
import DashboardPage from "../hrm.onesstech_pompages/dashboardpage"
import path from "path"
import fs from "fs"
let datafile=fs.readFileSync("E:/TEKPYRAMID/Desktop/PLAYWRIGHTFILES/tests/pompages/hrm.onesstech_pompages/onesstech.json")
let testdata=JSON.parse(datafile)
//import testdata from "../../ONESSTECH_POM_PAGES/onesstech.json"

test("Login_with pom pages",async({page})=>{

let ipaddress=testdata.url
let usern=testdata.username
let pwdn=testdata.password
console.log(ipaddress)
console.log(usern)
console.log(pwdn)

        await page.goto(ipaddress)
        let l=new Loginp(page)
        await l.username.fill(usern)
        await l.password.fill(pwdn)
        await l.signin_btn.click()

        let d=new DashboardPage(page)
        await d.companydashboard.click()        
        await d.myDashboard.click()
        await d.Departments.click()
        












    console.log("last line executed");
  
    /*
    "url":"https://hrm.onesttech.com/sign-in",
    "username":"admin@onesttech.com",
    "password":"12345678"
*/

})
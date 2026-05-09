import {test} from "@playwright/test"
import fs from "fs"
import path from "path"
let datafile=fs.readFileSync(path.join(__dirname,"testdata/login.json"))    // it contains JSON object
let data=JSON.parse(datafile)                                               // it contains java script object

test("Login ",async({page})=>{

    await page.goto(data.url)
    await page.locator("input#username").fill(data.usn)
    await page.locator("input#password").fill(data.pwd)
    await page.locator("button#submit").click()
    //await page.getByRole("button",{name:'Submit'})
    let title= await page.title()
    await console.log(title)
    if(title==="Logged In Successfully | Practice Test Automation")
    {console.log("valid credintals")}
    else
    {console.log("Invalid credintals")
    }
})
test.only("array of objects -Login ",async({page})=>{

    for(let d of data)
    {
    let url=d.url 
    let usn=d.usn
    let pwd=d.pwd       
     await page.goto(d.url)
    await page.locator("input#username").fill(d.usn)
    await page.locator("input#password").fill(d.pwd)
    await page.locator("button#submit").click()
    //await page.getByRole("button",{name:'Submit'})
    let title= await page.title()
    //await console.log(title)

    /*   ===
        strict comparison
        tightly coupled
        
    */
    if(title==="Logged In Successfully | Practice Test Automation")      

    {console.log("valid credintals")}
    else
    {console.log("Invalid credintals")
    }
}
})

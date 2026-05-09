import {test} from "@playwright/test"
import fs from "fs"
import path from "path"
let datafile=fs.readFileSync("tests/DataDrivernTesting/testdata/valid_invalid_data.json")    // it contains JSON object
let data=JSON.parse(datafile)                                               // it contains java script object

test("( ITERATING OVER VALID AND INVALID KEY )object key with array objects -Login ",async({page})=>{

    for(let d of data.valid)
    {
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
    for(let d of data.invalid)
    {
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

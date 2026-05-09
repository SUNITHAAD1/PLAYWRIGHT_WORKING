import {test} from "@playwright/test"
// import path from "path"
// import fs from "fs"
// let datafile=fs.readFileSync("C:/Users/DELL/Desktop/PLAYWRIGHTFILES/tests/DataDrivernTesting/testdata/jsondata_pompages.json")
// let testdata=JSON.parse(datafile)
import landin from "./landin.page"
import console from "console"
import signup from "./signup.page"
import signin from "./signin.page"
import homepage from "./homepage.page"
import createticket from "./createticket.page"
//import testdata from "C:/Users/DELL/Desktop/PLAYWRIGHTFILES/tests/DataDrivernTesting/testdata/jsondata_pompages.json"
test(" POM IMPLEMENTATION",async({page})=>{
    //handling alerts
    page.on("dialog",async(dialog)=>{
         console.log(dialog.message);
         await dialog.dismiss()    })
    let randomnumber=Math.floor(Math.random() * 1000);
    let url=testdata.url
    let ename=(testdata.ename)+randomnumber
    let emailid=(testdata.emailid)+randomnumber+("@gmail.com")
    let password=testdata.password
    let retypepwd=testdata.retypepwd
    let contact=testdata.contact
    let sub=testdata.subj
    let desc=testdata.descr
    console.log(randomnumber);
    console.log(emailid);
    
    // launch url     http://49.249.28.218:8081/TestServer/Build/Small_CRM/

    await page.goto(url)
    let l=new landin(page)
    await l.landin_page();

    let signupup=new signup(page)
    await signupup.signup_page(ename,emailid,password,retypepwd,contact)
   
    let signinin=new signin()
    await signinin.signup_page(emailid,password)

    let home=new homepage();
    home.homepagebusinesslogic_createticket()

    let cretick=new createticket()
    await cretick.createticket_logic(sub,desc)

  await page.screenshot({path:"Screenshot/ticket.png"})
  console.log(`last line executed`)
})


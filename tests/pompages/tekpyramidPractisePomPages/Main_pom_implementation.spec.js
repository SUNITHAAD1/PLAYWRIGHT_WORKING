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
import testdata from "E:/TEKPYRAMID/Desktop/PLAYWRIGHTFILES/tests/DataDrivernTesting/testdata/jsondata_pompages.json"  
test(" POM IMPLEMENTATION",async({page})=>{
    //handling alerts
    page.on("dialog",async(dialog)=>{
        console.log(dialog.message);
        await dialog.accept()    
    })
    let l=new landin(page)
    let signupup=new signup(page)
    let signinin=new signin(page)
    let hp=new homepage(page)
    let createtick=new createticket(page)
    
    let randomnumber=Math.floor(Math.random() * 1000);
    console.log(randomnumber);

    let url=testdata.url
    let ename=(testdata.ename)+randomnumber
    let emailid=(testdata.emailid)+randomnumber+("@gmail.com")
    let password=testdata.password
    let retypepwd=testdata.retypepwd
    let contact=testdata.contact
    let sub=testdata.subj
    let desc=testdata.descr
    
    // launch url     http://49.249.28.218:8081/TestServer/Build/Small_CRM/
    await page.goto(url)
    l.signuplink.click()

    await page.waitForTimeout(3000)
    await signupup.textboxname.fill(ename)
    await signupup.email.fill(emailid)
    await signupup.pwd.fill(password)
    await signupup.rpwd.fill(retypepwd)
    await signupup.contactnumber.fill(contact)
    await signupup.rfemale.click()
    await signupup.submit.click()

    await page.waitForTimeout(3000)
    await signinin.emailtextbox.fill(emailid+randomnumber+"@gmail.com")
    await signinin.pwdtextbox.fill(password)
    await signinin.submitbutton.click()

    await page.waitForTimeout(3000)
    await hp.createticket.click();

    await page.waitForTimeout(3000)
    await createtick.subje.fill(sub)
    await createtick.tasktype.selectOption({value:'billing'})
    await createtick.priority.selectOption({value:'important'})
    await createtick.description.fill(desc)
    await createtick.sendbutton.click()
    await console.log(page.title)
    
    await page.screenshot({path:"Screenshot/ticket.png"})

//    // await signupup.signup_page(ename,emailid,password,retypepwd,contact)
      console.log(`last line executed`)

})


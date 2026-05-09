import {test as basetest} from "@playwright/test"

//basetest alias name,  so basetest.extend 

export const test= basetest.extend({

    loginfixture:async({page},use)=>{
        
        console.log("you are in newly created fixture");
        await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
        
         await page.getByPlaceHolder("Enter your name").fill("sunitha")
        // await page.getByPlaceHolder("Enter Your Email").fill("sunitha12345@gmail.com")
        // await page.getByPlaceHolder("Enter your password").fill("sunitha@123")
        // await page.getByRole("button",{name:'Register'}).click()
    await use()
    }
})
import {test} from "@playwright/test"
test("Handling Notification popup",async({browser})=>{
     let context= await browser.newContext({permissions:["notifications","microphone","camera","geolocation"]})
     let page= await context.newPage()
    await page.goto("https://demoapps.qspiders.com/ui/browserNot?sublist=0")
    await page.getByText("Notification",{exact:true}).click()
    //await page.evaluate(()=>{})
    // validation of permission status

    let result=await page.evaluate(()=>{
                                        return Notification.requestPermission()                                    
    })
    console.log(`Permissions:${result}`);

    await page.waitForTimeout(2000)

    // remove all given  permission - validation
    await context.clearPermissions()
   
     let result1=await page.evaluate(()=>{
                                        return Notification.requestPermission()                                    
    })
    console.log(`Permissions:${result1}`);


})
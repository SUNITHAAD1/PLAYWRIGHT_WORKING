import {test} from "@playwright/test"

test("Notification popup",async({browser})=>{

    let context=await browser.newContext()
    let page=await context.newPage()
    await page.goto("")

    await page.getByRole("button",{name:'Notification'}).click()
    // await page.evaluate(()=>{})
    // validation of permission status...
    let result=await page.evaluate(()=>{return Notification.requestPermission()})
    console.log(`Permissions:${result}`);
    })
    test("Notification popup- only through browser context",async({browser})=>{

    let context=await browser.newContext({permissions:["Notifications"]})
    let page=await context.newPage()
    await page.goto("")

    await page.getByRole("button",{name:'Notification'}).click()
    // await page.evaluate(()=>{})
    // validation of permission status...
    let result=await page.evaluate(()=>{return Notification.requestPermission()})
    console.log(`Permissions:${result}`);
    })


    
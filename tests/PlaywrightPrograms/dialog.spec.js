import {test} from "@playwright/test"
page.on("dialog",async(dialog)=>{
    if(dialog.type()=='alert')
    {   console.log(await dialog.message()); 
         await dialog.accept()           }
     elseif(dialog.type()=='confirm')
    {   await dialog.accept()         }
    
    elseif(dialog.type()=='prompt')
    {   if(dialog.defaultvalue=='tom')
            {   console.log(await dialog.defaultvalue());   }
            else
            {   await dialog.accept("tom")    }
             }
})
test("handling dialogs and assertions",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")
await page.getByRole("button",{name:'Simple Alert'}).click()
await page.getByRole("button",{name:'Confirmation Alert'}).click()
await page.getByRole("button",{name:'Prompt Alert'}).click()

})

test("dialogs using page once",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")
})
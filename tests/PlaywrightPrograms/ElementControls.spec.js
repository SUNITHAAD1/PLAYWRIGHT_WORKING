import {test} from "@playwright/test"
import { log } from "node:console"
test("Element control operations",async({page})=>{
    await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0")  //url changed
    
 let a=page.locator("//section[text()='Button']").waitFor({state:'visible',timeout:5000})
 a.isVisible()


   
   /* await page.locator("//section[text()='Text Field']").click()
    await page.locator("//input[@id='name']").fill("sunitha")
    let a =await page.locator("//input[@id='name']").inputValue()
    console.log(a)
    
    await page.locator("//input[@id='email']").type("sunitha naidu____xxxxxxx")
   let b= await page.locator("//input[@id='email']").getAttribute('id')
   console.log(b)
   /*
  let innertext=await page.locator("//div]").innerText()
console.log(`INNER TEXT METHOD OUTPUT:${innertext}`)
console.log(innertext)
let textContent=await page.locator("//div").textContent()
console.log(`TEXT CONTENT METHOD OUTPUT:${textContent}`)
console.log(textContent)
   */
    console.log("executed........");
    

})
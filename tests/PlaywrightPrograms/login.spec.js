import {test} from "@playwright/test"
test("working on sauce demo - Login page",async({page})=>{
   await page.goto("https://demo.nopcommerce.com/login")
   await page.getByLabel('#Email').fill("su")


  
  /*
  await page.goto("https://www.saucedemo.com/")
   await page.locator('#user-name').fill("standard_user")
   await page.locator('#password').fill("secret_sauce")
   await page.locator('#login-button').click()
*/
   /*
   await page.locator("//input[@id='user-name']").fill("standard_user")
   await page.locator("//input[@id='password']").fill("secret_sauce")
   await page.locator("//input[@id='login-button']").click()
*/

console.log("last line executed .....");

})
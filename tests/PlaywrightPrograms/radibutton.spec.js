import {test} from "@playwright/test"
import { expect} from "@playwright/test"
/*
test("working on radio buttons",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/radio?sublist=0")
await page.waitForTimeout(2000)
await page.locator("//input[@id='attended']").click()
//await expect(await page.locator("//input[@id='attended']")).toBeChecked()
await expect(await page.locator("//input[@id='attended']").isChecked()).toBeTruthy()
//await expect(await page.locator("//input[@id='attended']").isChecked()).toBeFalsy()

console.log("................last line executed in radio buttons .........")

})
*/
test("working on checkbox",async({page})=>{
await page.goto("ui/checkbox?sublist=0")
await page.waitForTimeout(2000)
await page.locator("//input[@id='domain_a']").check()
await page.locator("//input[@id='domain_a']").uncheck()

//await expect(await page.locator("//input[@id='domain_a']")).toBeChecked()
//await expect(await page.locator("//input[@id='domain_a']").isChecked()).toBeTruthy()
await expect(await page.locator("//input[@id='domain_a']").isChecked()).toBeFalsy()

console.log("................last line executed in check box .........")

})


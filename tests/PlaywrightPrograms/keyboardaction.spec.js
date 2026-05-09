import {test} from "@playwright/test"
/*
test("KEYBOARD ACTIONS",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
await page.waitForTimeout(2000)
//await page.locator('#name').type("sunitha naidu")

// second way
await page.type('#name',"sunitha naiduuuu")
await page.locator('#name').click()
await page.keyboard.type("SUNITHA")
})

test.skip("KEYBOARD ACTIONS - INSERT TEXT",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
await page.waitForTimeout(3000);
await page.locator('#name')
await page.keyboard.insertText('sunitha')
console.log("last line execued")
})

test.only("KEYBOARD -down &up",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
await page.waitForTimeout(2000);
await page.locator('#name').fill("suni")
await page.keyboard.down("Space")
await page.keyboard.up("Space")
await page.keyboard.down("A")
await page.keyboard.up("A")
await page.keyboard.press('Tab')
await page.keyboard.type('suni123@gmail.com')
await page.keyboard.press('Control+AC')
//await page.keyboard.press('C')
await page.keyboard.press('Tab')
await page.keyboard.press('Control+V')
console.log("last line execued")
})
*/
test.only("KEYBOARD -scrolling - amazon app",async({page})=>{
await page.goto("https://www.amazon.in/")
await page.locator("#twotabsearchtextbox").fill("shoes")
await page.waitForTimeout()
for (let index=1; index<11;index++){
    await page.keyboard.press("ArrowDown")
}
for (let index=1; index<6;index++){
    await page.keyboard.press("ArrowUp")
}

})
import {test} from "@playwright/test"
test("MOUSE ACTIONS ",async({page})=>{
    //left click with arguments ,, by default - left button
    /*
   await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0")
   await page.locator("//button[text()='Yes']").click({button:"left",timeout:2000, clickCount:3})
   await page.waitForTimeout(3000)
   */
  /*
   // right click ---- In click - right button
   await page.goto("https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1")
   await page.locator("#btn_a").click({button:"right",timeout:2000, clickCount:3})
   await page.waitForTimeout(3000)
   */
  /*
   // double click 
   await page.goto("https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2")
   await page.locator("#btn_a").dblclick({button:"right",timeout:2000, clickCount:3})
   await page.waitForTimeout(3000)
  */
 /*
 //hover, mouse down and mouse up   ---(click and hold in selenium )
   await page.goto("https://demoapps.qspiders.com/ui/clickHold?sublist=0")
   await page.locator("#circle").hover()
   await page.mouse.down()
   await page.waitForTimeout(6000)
   await page.mouse.up()
   await page.waitForTimeout(3000)
*/
/*
//hover, mouse down and mouse up   ---(click and hold in selenium )
   await page.goto("https://demoapps.qspiders.com/ui/clickHold?sublist=0")
   await page.locator("#circle").click({trial:false})
   await page.locator("#circle").dispatchEvent('mousedown')
   await page.waitForTimeout(6000)
   await page.mouse.up()
   await page.waitForTimeout(3000)
*/
/*
// handling with disabled events

   await page.goto("https://demoapps.qspiders.com/ui/button/buttonDisabled?sublist=4")
   await page.locator("#submitButton")
   await page.locator("#submitButton").dispatchEvent('click')
   await page.waitForTimeout(3000)
*/
   
   await page.goto("https://demoapps.qspiders.com/ui/radio?sublist=0")
   await page.locator("//span[text()='UPI']").hover()
   await page.waitForTimeout(3000)
   await page.mouse.move(100,100)
   await page.waitForTimeout(5000)


   
})
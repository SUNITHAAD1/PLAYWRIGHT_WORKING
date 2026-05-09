import {test} from "@playwright/test"
test("scrolling",async({page})=>{
  /*
  // move down with 'y' axis and move right with 'x axis'
    await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabVertical")
    await page.mouse.move(0,1000)
    await page.waitForTimeout(2000)
    await page.mouse.move(0,-500)
    await page.waitForTimeout(2000)

    await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabVertical")
    await page.locator("//button[text()='Accept Our Policy']").scrollIntoViewIfNeeded()
    await page.waitForTimeout(2000)

    // horizontal move
    await page.goto("https://demoapps.qspiders.com/ui/scroll/horizontal?scenario=1")
    await mouse.move(1000,0)
    await page.waitForTimeout(2000)
    await page.mouse.move(-700,0)
    await page.waitForTimeout(2000)

    //MOVING WITH WHEELS 
    await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabHorizontal")
    await page.mouse.wheel(1000,0)
    await page.waitForTimeout(2000)

    await page.mouse.wheel(-700,0)
    await page.waitForTimeout(2000)

*/
/*
//DRAG AND DROP IN 3 WAYS..
//LOCATE AN ELEMENT DRAG AND DROP ANYWHERE
//DRAG AND DROP TO TAGETED ELEMENTS
//DRAG AND DROP BY TAKING ELEMENT LOCATION
// DIRECT WAY - PLAYWRIGHT METHOS---- SRC, DEST   (SRC.DRAGTO(DEST))
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop?sublist=0")
    await page.locator("//div[text()='Drag Me']")
    await page.waitForTimeout(2000)
    await page.mouse.move(300,500)
    await page.waitForTimeout(2000)
    */
   /*
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2")
   let src=await page.locator("//div[text()='Mobile Charger']")
   await page.waitForTimeout(2000)
   let dest=await page.locator("//div[text()='Mobile Accessories']")
   page.waitForTimeout(2000)
    src.dragTo(dest)
    */
// drag and drop by taking element location
await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2")
await page.locator("//div[text()='Mobile Charger']").hover()
await page.mouse.down()
let box=await page.locator("//div[text()='Mobile Accessories']").boundingBox()
await page.mouse.move(box.x,box.y)

await page.mouse.up()

   /*
  // using playwright drag and drop command
   await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2")
   let src1=await page.locator("//div[text()='Mobile Charger']")
   let src2=await page.locator("//div[text()='Mobile Cover']")
   let dest1=await page.locator("//div[text()='Mobile Accessories']")
   await src1.dragTo(dest1)
   await src2.dragTo(dest1)
   
   let src3=await page.locator("//div[text()='Laptop Charger']")
   let src4=await page.locator("//div[text()='Laptop Cover']")
   let dest2=await page.locator("//div[text()='Laptop Accessories']")
   await src3.dragTo(dest2)
   await src4.dragTo(dest2)
    */
   /*
   await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2")
   await page.locator("//div[text()='Mobile Charger']").hover()
   await page.mouse.down()
   await page.waitForTimeout(2000)
   await page.locator("//div[text()='Mobile Accessories']").hover()
   await page.mouse.up()
   await page.waitForTimeout(2000)
   await page.locator("//div[text()='Mobile Cover']").hover()
   await page.mouse.down()
   await page.waitForTimeout(2000)
   await page.locator("//div[text()='Mobile Accessories']").hover()
   await page.mouse.up()
   await page.waitForTimeout(2000)
   await page.locator("//div[text()='Laptop Charger']").hover()
   await page.mouse.down()
   await page.waitForTimeout(2000)
   await page.locator("//div[text()='Laptop Accessories']").hover()
   await page.mouse.up()
   await page.waitForTimeout(2000)
   await page.locator("//div[text()='Laptop Cover']").hover()
   await page.mouse.down()
   await page.waitForTimeout(2000)
   await page.locator("//div[text()='Laptop Accessories']").hover()
   await page.mouse.up()
   await page.waitForTimeout(2000)
  */
})
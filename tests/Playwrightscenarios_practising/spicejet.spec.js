import {test,expect} from "@playwright/test"

test.only("SPICEJET APPLICATION- data-testId",async({browser})=>{
   let context =await browser.newContext()
   let page=await context.newPage()
   // let [page]=await Promise.all([
   //                             page1.waitForLoadState({state:'load'}),
   //                             page1.goto("https://www.spicejet.com/")
   //                               ])
    page.goto("https://www.spicejet.com/")
   let dep= await page.getByTestId("to-testID-destination").click()
   await page.locator("(//div[@class='css-1dbjc4n']/descendant::div[@class='css-76zvg2 r-cqee49 r-ubezar r-1kfrs79'])[7]").click()
   // airportcode=await page.getByPlaceholder("Enter airport code/city").fill("BOM")   //Mumbai
  
  //await dep.selectOption({label:"Bengaluru"})
  // await page.keyboard.press("Enter")
  // await page.locator("//div[@class='css-1dbjc4n']/child::div[@data-testid='undefined-month-April-2026']/descendant::div[@data-testid='undefined-calendar-day-26']").click()
      let depaturedate=await page.getByTestId("departure-date-dropdown-label-test-id").inputValue()
   await console.log(depaturedate)
   await page.getByTestId("home-page-flight-cta").click()
      await page.waitForTimeout(2000)
   await page.locator("#onward-flight-container").first().waitFor()
   let allflights=await page.locator("#onward-flight-container").allTextContents()
   for(let t of allflights)
   {      console.log(t)         }
   console.log(`LAST LINE EXECUTED`);
})


test("SPICE JET APPLICATION-",async({browser})=>{
   let context =await browser.newContext()
   let page=await context.newPage()
   await page.goto("https://www.spicejet.com/")
   await page.locator("//div[@data-testid='to-testID-destination']").fill("BLR")
   await page.keyboard.press("Enter")
   await page.locator("//div[@data-testid='undefined-calendar-day-8']").hover()
   await page.mouse.press()
   let depaturedate=await page.locator("//div[@data-testid='departure-date-dropdown-label-test-id']").inputValue()
   await console.log(depaturedate)
   await page.locator("//div[@data-testid='home-page-flight-cta']").click()
      await page.waitForTimeout(2000)
   await page.locator("#onward-flight-container").first().waitFor()
   let allflights=await page.locator("#onward-flight-container").allTextContents()
   for(let t of allflights)
   {           console.log(t)           }
   console.log(`LAST LINE EXECUTED`);
})

import {test,expect} from "@playwright/test"
import { log } from "node:console"
test.beforeEach("before each -executed-",async({browser})=>{
   let context =await browser.newContext()
   let page=await context.newPage()
   await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
   
})

test("radio buttons - rahulshettyacademy.com/AutomationPractice/",async({browser})=>{
   let radio=await page.getByLabel("radio1")
   radio.check()
   await expect(radio).toBeChecked()
})
test("SUGGESTION",async({browser})=>{
   await page.getByPlaceholder("Type to Select Countries").fill("ind").first().waitFor()
   let allText=await page.locator("(//div[@class='ui-menu-item-wrapper'])").allTextContents()
   expect(allText).toHaveLength(2)
         for(let key of allText)
               {
               console.log(key)
               }     
   await page.locator("(//div[@class='ui-menu-item-wrapper'])[2]").click()
   page.waitForTimeout(2000)
   let textval=await page.getByPlaceholder("Type to Select Countries").inputValue()
   expect(textval).toBe("india")
})
test("DROPDOWNS",async({browser})=>{
   let dropdownele1=await page.getByRole("textbox",{name:'dropdown-class-example'}).selectOption({index:0});
   await expect(dropdownele1).toHaveValue('option1')
   let dropdown_ele2=await page.getByRole("textbox",{name:'dropdown-class-example'}).selectOption({value:'option2'});
   await expect(dropdown_ele2).toHaveValue('option2')
   let dropdown_ele3=await page.getByRole("textbox",{name:'dropdown-class-example'}).selectOption({label:'option3'});
   await expect(dropdown_ele3).toHaveText('option3')
})
test("CHECKBOX",async({browser})=>{
  await page.waitForLoadState('domcontentloaded');
   let checkbox1=await page.locator("#checkBoxOption1").check()
   await expect(checkbox1).toBeChecked()
   let checkbox2=await page.locator("#checkBoxOption1").uncheck()
   await expect(checkbox2).not.toBeChecked()

})
test("WINDOWS",async({browser})=>{
   await page.waitForLoadState('domcontentloaded');
   let [window2]=await Promise.all([
                  page.waitForEvent("popup"),
                  page.getByRole('button',{name: 'Open Window'}).click()
                     ])
   await window2.waitForLoadState()
   await expect(window2).toHaveURL('/rahulshettyacademy/')
   let search1=await window2.getByPlaceholder("What are you looking for?").fill("playwright")
   await expect(search1).toHaveText("playwright")

   await window2.getByRole('button',{name: 'Search'}).click()
   
   let [window3]=await Promise.all([
                                       page.waitForEvent("popup"),
                                       await window2.getByRole("//a[@href='/topics/business.html']").click()
                                       ])
                                       
   let url=window3.url();
   await expect(url).toHaveURL("https://www.dot-consulting.org/topics/business.html")
})
test("SWITCH TABS",async({browser})=>{
   let [newTab]=await Promise.all([
                                       page.waitForEvent("popup"),
                                       await page.getByRole('link',{name:'opentab'}).click()
                                       ])
   await newTab.waitForLoadState();
   await expect(newTab).toHaveURL('/qaclickacademy/');
   await page.getByTestId("Get This Domain").click()
   console.log("LAST LINE EXECUTED");

})

test("ALERTS-rahulshettyacademy.com/AutomationPractice/",async({browser})=>{
   

   console.log("LAST LINE EXECUTED");

})
test("WEB TABLE",async({browser})=>{
   let alltable=await page.getByRole("table",{name:'product'}).allTextContents()
   console.log(alltable.length());
   await expect(alltable).toBeGreaterThan(5)

   for(const t of alltable)
   {  
      console.log(t);
   }
})
test.only("ELEMENT DISPLAYED",async({browser})=>{
   await page.locator("#show-textbox").click()
   await page.getByPlaceholder("Hide/Show Example").isVisible()
   await page.getByPlaceholder("Hide/Show Example").fill("sunitha")
   await page.getByPlaceholder("Hide/Show Example").inputValue()
   await expect(textbox).toHaveText("sunitha")
   await page.locator("#hide-textbox").click()
   await page.getByPlaceholder("Hide/Show Example").isHidden()

   console.log("LAST LINE EXECUTED");

})

test("WEBTABLE FIXED HEADER",async({browser})=>{
   await page.locator(".tableFixHead").first().waitFor()
         //table.toBeVisible() 
  console.log("-----------------------------------------VALUES IN TABLE--------------------")
   let alldata= await page.locator(".tableFixHead").allTextContents()
   for (const d of alldata)
   {
      console.log(d);        
      
   }
   await expect(alldata).toContain('Alex')
   console.log("-------------------------------------------Memory address--------------------")
    let alladdr=await page.locator(".tableFixHead").all()
   for (const d of alladdr)
   {
       console.log(d);        
      
   }
   await expect(alladdr).toHaveLength(3)
  
   console.log("LAST LINE EXECUTED");

})

test("MOUSE OVER",async({browser})=>{
   // let context =await browser.newContext()
   // let page=await context.newPage()
   // await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
   await page.getByRole("button",{name:'Mouse Hover'}).hover()
   await page.getByRole("link",{name:'Top'}).click()
   await expect(page).toHaveURL(/AutomationPractice/)
   
   await page.getByRole("button",{name:'Mouse Hover'}).hover()
   await page.getByRole("link",{name:'Reload'}).click()
   await expect(page).toHaveURL(/AutomationPractice/)
   
   console.log("LAST LINE EXECUTED");

})

test("FRAMES",async({browser})=>{
   // let context =await browser.newContext()
   // let page=await context.newPage()
   // await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
   let frames=await page.frame()
   console.log(frames);
   let frame1=await page.frame({url:'https://legacy.rahulshettyacademy.com/'})
   frame1.locator("")

   console.log("LAST LINE EXECUTED");
})

test("FRAMES1- chatgpt code", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

  const frame = page.frameLocator("#courses-iframe");

  const link = frame.locator("a[href*='lifetime-access']");

  await expect(link).toBeVisible();

  const text = await link.textContent();
  expect(text).toContain("Access");
});



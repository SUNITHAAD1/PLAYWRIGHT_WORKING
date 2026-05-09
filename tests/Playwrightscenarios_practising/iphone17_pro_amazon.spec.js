import {test} from "@playwright/test"
test("iphone17_pro_amazon",async({browser})=>{
    let context =await browser.newContext()
    let page=await context.newPage()
    await page.goto("https://www.amazon.in/")
    await page.getByPlaceholder("Search Amazon.in").fill("iphone 17")
    await page.locator("//div[@id='sac-suggestion-row-1']").click()
    //let [page2]= await promise.all([page.waitForEvent("popup"),page.locator("(//div[@class='puisg-col-inner'])[1]").click()])
    await page.locator("(//div[@class='puisg-col-inner'])[1]").click()
    let [page2]= await promise.all([    page.waitForEvent("popup"), 
                                        page.locator("//div[@id='buyBackAccordionRow']").click()     
                                        ])
    await page2.locator("//span[@id='chooseButton']").click()
    await page.waitForTimeout(3000)
    await page.locator("//select[@name='buyBackDropDown1']").selectOption({value:'Samsung'})
    await page.locator("//select[@name='buyBackDropDown2']").selectOption({index:0})
    await page.locator("//div[@id='buyBackDropDowns3']").selectOption({index:0})
    await page.locator("//input[@id='noBodyDamageCheckbox']").click()
    await page.locator("//span[@id='value-commensurate-with-granularity-continue-button-announce']").click()

})
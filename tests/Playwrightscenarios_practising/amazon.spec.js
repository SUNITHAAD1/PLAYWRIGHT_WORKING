import {test} from "@playwright/test"

test("AMAZON SCENARIO",async({browser})=>{
    let context =await browser.newContext()
    let page=await context.newPage()
     await page.goto("https://www.amazon.com/")
     await page.getByPlaceholder("Search Amazon").fill("airfryer")    
     await page.keyboard.press("Enter")
     await page.locator("//div[@data-cy='title-recipe']").first().waitFor()
     let productname=await page.locator("//div[@data-cy='title-recipe']").allTextContents()

    await page.locator("//div[@class='a-section a-spacing-small a-spacing-top-small']/descendant::span[@class='a-price-whole']").first().waitFor()
    let productprices=await page.locator("//div[@class='a-section a-spacing-small a-spacing-top-small']/descendant::span[@class='a-price-whole']").allTextContents()
    console.log(productname.length);
    
    for (let i = 0; i < productname.length; i++) {
    console.log(`Product: ${productname[i]} | Price: ${productprices[i]}`);
    }
    await expect(productname.length).toBe(productprices.length)

                    // other methodology 
                    // const count=await Math.min(productname.length,productprices.length)
                    // for(let i=0;i<count;i++)
                    // {
                    //     console.log(`Product Name:${productname[i]} | Product Price:${productprices[i]}`);
                    // }

})


                    
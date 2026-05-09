import {test} from "@playwright/test"
/*
test("WORKING ON DROPDOWN - single dropdowns",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0")
await page.locator("//select[@id='country_code']").selectOption({index:0})
await page.waitForTimeout(4000)
await page.locator("//select[@id='country_code']").selectOption({value:"+01"})
await page.waitForTimeout(4000)
await page.locator("//select[@id='country_code']").selectOption({label:"+92"})
await page.waitForTimeout(4000)
console.log("last line executed..........");
})

test.skip("WORKING ON DROPDOWN - Multiselect dropdowns",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1")
//await page.locator("#select-multiple-native").selectOption([{index:0},{index:2},{index:3}])
//await page.waitForTimeout(4000)
await page.locator("#select-multiple-native").selectOption([{value:"White Gold Plated Princess"},{value:"Pierced Owl Rose Gold Plated Stainless Steel Double"},{value:"WD 2TB Elements Portable External Hard Drive - USB 3.0"}])
await page.waitForTimeout(4000)
})

test("WORKING ON DROPDOWN - CUSTOM DROPDOWNS",async({page})=>{
await page.goto("https://www.amazon.com/s?i=specialty-aps&bbn=16225009011&rh=n%3A%252116225009011%2Cn%3A281407&ref=nav_em__nav_desktop_sa_intl_accessories_and_supplies_0_2_6_2")
await page.locator("//select[@id='s-result-sort-select']").click({force:true})
await page.waitForTimeout(3000)
let allSugg=await page.locator("//a[@class='a-dropdown-link']").first().waitFor()
for(let key in allSugg)
    {
let text=await key.textcontent()
if(text.includes('Best'))
    {   await key.click()   }
    await page.waitForTimeout(2000)
    }
})

test("WORKING ON DROPDOWN - AUTO SUGGESTION EDIT BOX- KEYBOARD ARROWDOWN / DYNAMIC SUGGESTIONS",async({page})=>{
await page.goto("https://www.amazon.com/")
await page.locator("#twotabsearchtextbox").fill("shoes")
await page.waitForSelector("(//div[@class='s-suggestion-container'])[1]")
await page.keyboard.press("ArrowDown")
await page.keyboard.press("Enter")
await page.waitForTimeout(2000)
})
*/
test("WORKING ON DROPDOWN - AUTO SUGGEST EDIT BOX / DYNAMIC SUGGESTIONS",async({page})=>{
await page.goto("https://www.amazon.com/")
await page.locator("#twotabsearchtextbox").fill("shoes")
await page.waitForSelector("(//div[@class='s-suggestion-container'])[1]")
let allOptions=await page.locator("//div[@class='s-suggestion-container']").all()
for(let key of allOptions)
{
    let text= await key.textContent()
    if(text.includes('for women'))
    {        await key.click()
        
            break;
    }
}
await page.waitForTimeout(2000)
})

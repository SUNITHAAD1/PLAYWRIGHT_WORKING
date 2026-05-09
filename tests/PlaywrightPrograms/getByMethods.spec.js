import {test} from "@playwright/test"
test("GETBYMETHODS PRACTISE",async({page})=>{
/*
await page.goto("https://demo.nopcommerce.com/login")
await page.waitForTimeout(2000)
await page.getByLabel("Email:").fill("suni123@gmail.com")
await page.waitForTimeout(2000)
await page.getByLabel("Email:").clear()
await page.getByLabel("Password:").fill("password123@gmail.com")
await page.waitForTimeout(2000)
await page.getByLabel("Password:").clear()
await page.getByPlaceholder("Search store").fill("Electronic devices")
await page.waitForTimeout(2000)
await page.getByPlaceholder("Search store").clear()
await page.waitForTimeout(2000)
await page.getByAltText("//img[@alt='nopCommerce demo store']")
await page.waitForTimeout(2000)
await page.getByText("Computers").first().click();
*/
await page.goto("https://demo.nopcommerce.com/electronics")
await page.getByTitle("Show products in category Camera & photo").first().click();
await page.waitForTimeout(3000)
await page.getByRole("link",{name:'camera & photo'}).first().click();
await page.getByTestId("password").fill("abcdefghijkl")





})
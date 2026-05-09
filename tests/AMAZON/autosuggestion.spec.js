import {test} from "@playwright/test"
import testdata from "../AMAZON/amazonDDT.json"
import { Genericutility } from "./genericutility"

test.only("amazon-autosuggestions",async({browser})=>{

    let context=browser.newContext()
    let page=await context.newPage()
    await page.goto(u)

    let u=testdata.url;
    let d1=Genericutility.readdatafromXL;
    let d2;
    let d3=Genericutility.randomnumber;

    console.log(u);
    console.log(d1);
    console.log(d3);

    await page.locator("input[id='twotabsearchtextbox']").fill(d1)
    await page.locator("#sac-suggestion-row-2").first().waitFor()
    let allvalue=await page.locator("#sac-suggestion-row-2").allTextContents()
    console.log(allvalue);
    


})

import {test} from "@playwright/test"
test.slow("Test Anotation1",async(page)=>{
    
    await page.goto("https://chatgpt.com/")
    
    console.log("Test1")})

test.skip("Test Anotation2",()=>{console.log("Test2")})

test.fixme("Test Anotation3",()=>{
        console.log("Test3")})

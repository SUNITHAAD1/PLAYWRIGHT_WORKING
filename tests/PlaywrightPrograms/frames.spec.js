import {test} from "@playwright/test"
test("frames -approach1",async({page})=>{

    await page.goto("https://ui.vision/demo/webtest/frames/")
    let total_frame=await page.frames()
   console.log(await total_frame.length)
   for(let frame of total_frame) 
   { console.log(await frame.title())
   }
   console.log(await page.title())
   
})
test("APPROACH -1 FRAMES WITH NAME AND LOCATPR URL",async({page})=>{

    await page.goto("https://ui.vision/demo/webtest/frames/frame_1.html")   // url in the frame
    page.locator("//input[@name='mytext1']").fill("sunitha frame 1")
    await expect(await page.locator("//input[@name='mytext1']").inputValue()).toBe('sunitha frame 1')
})

test("APPROACH -2 FRAMES WITH NAME AND LOCATPR URL",async({page})=>{

    await page.goto("https://ui.vision/demo/webtest/frames/frame_1.html")   // url in the frame
})
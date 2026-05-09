import {test} from "@playwright/test"
import path from "path"
import fs from "fs"

test.only("file fownloading",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
await page.getByRole("textbox",{name:'Enter text here'}).fill("I am downloading.....")
await page.getByRole("button",{name:'Download'}).click()
page.waitForTimeout(3000)
})

test("file fownloading- with waitForEvent Functions",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
await page.getByRole("textbox",{name:'Enter text here'}).fill("I am downloading.....")
let [downloadfile]=await Promise.all()([
                    page.waitForEvent("download"),
                    await page.getByRole("button",{name:'Download'}).click()
                    ])
let downloadfolder="C:/Users/DELL/Desktop/PLAYWRIGHTFILES/tests/Download"
let filename=downloadfile.suggestedFileName()
await downloadfile.saveAs(path.join(downloadfolder,filename))
})
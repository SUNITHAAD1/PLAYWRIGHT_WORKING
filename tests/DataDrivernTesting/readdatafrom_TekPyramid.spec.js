import {test} from "@playwright/test"
import excel from "exceljs"
import path from "path"

test("reading multiple urls in xl",async({page})=>{
let book=new excel.Workbook()
await book.xlsx.readFile(path.join(__dirname,"testdata/exceldata.xlsx"))
let sheet=book.getWorksheet("Sheet3")
let alldata=[]
for(let r=1;r<=sheet.actualRowCount;r++){
        let row=sheet.getRow(r)
        let url=row.getCell(1).toString()
        let usn=row.getCell(2).toString()
        let pwd=row.getCell(3).toString()
        alldata.push({url:url,usn:usn,pwd:pwd})
}
console.log(alldata);

for(let d of alldata)
{
await page.goto(d.url)
await page.waitForTimeout(3000)
await page.getByRole("link",{name:'CRM'}).click()
//page.waitForTimeout(3000)
let p2=page.waitForEvent("popup")
await page.getByRole("link",{name:'Small CRM'}).click()
let page2=await p2
await page2.getByRole("link",{name:'Admin'}).click()
await page2.locator("#txtusername").fill('admin')
await page2.locator("#txtpassword").fill('admin')
await page2.waitForTimeout(2000)
await page2.getByRole("button",{name:'Login'}).click()
await page.waitForTimeout(3000)
await page2.close()
}
})
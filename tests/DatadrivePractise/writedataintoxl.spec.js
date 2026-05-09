import {test} from "@playwright/test"
import excel from "exceljs"
test("write data into xl",async({page})=>{

let book=new excel.Workbook()
book.xlsx.readFile("C:/Users/DELL/Desktop/PLAYWRIGHTFILES/tests/DatadrivePractise/exceldata.xlsx")
let sheet=book.getWorksheet("Sheet5")
if(!sheet)
    {sheet=book.addWorksheet("Newsheet")}
// for(let row=0;row<sheet.actualRowCount;row++){
//     for(c=0;c<sheet.actualColumnCount;c++){
//         let data=sheet.getRow(row).getCell(c).toString()
//         console.log(data);        
//     }
// }
// book.xlsx.writeFile("C:/Users/DELL/Desktop/PLAYWRIGHTFILES/tests/DatadrivePractise/xlfilepractise.xlsx")

await page.goto("https://www.amazon.com/")
await page.getByPlaceholder("Search Amazon").fill("saree")
let [pagepromise]=await Promise.all()([
            page.waitForEvent(),
            page.locator(".s-suggestion-container").nth(5)
            ])
            
let allsugg=await page.locator(".s-suggestion-container").allTextContents()
console.log(allsugg);

for(let key in allsugg)
{
    let i=allsugg.indexOf(key)
    let data=sheet.getRow(1).getCell(i+1).toString()
    console.log(data);
    
}
book.xlsx.writeFile("C:/Users/DELL/Desktop/PLAYWRIGHTFILES/tests/DatadrivePractise/xlfilepractise.xlsx")

})
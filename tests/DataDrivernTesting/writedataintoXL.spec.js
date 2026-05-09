import {test} from "@playwright/test"
import excel from "exceljs"
import path from "path"

test.only("write data into XL",async({page})=>{

    let book=new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,"testdata/exceldata.xlsx"))
    let sheet=book.getWorksheet("Sheet2")
    let data=sheet.getRow(2).getCell(1).value="hello"
    book.xlsx.writeFile(path.join(__dirname,"testdata/exceldata.xlsx"))
})


test("Multiple autosuggestions into XL",async({page})=>{

    let book=new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,"testdata/exceldata.xlsx"))
    let sheet=book.getWorksheet("Sheet6")
    if(!sheet){     
        sheet=book.addWorksheet("sheet11")   
      }
    await page.goto("https://www.amazon.com/")
    await page.waitForTimeout(2000)
    await page.locator("//input[@id='twotabsearchtextbox']").fill("shoes")
    await page.waitForTimeout(2000)
    
    await page.locator("//div[@class='s-suggestion-container']").first().waitFor()
   let alloptions=await page.locator("//div[@class='s-suggestion-container']").allTextContents()
    await console.log(alloptions)
    for (let text of alloptions)
        {
            let i= alloptions.indexOf(text)
           //let data= sheet.getRow(1).getCell(i+1).value=text  //Horizontal printing
           let data= sheet.getRow(i).getCell(1).value=text  //vertical printing 
           console.log(data);
            
        } 
        await book.xlsx.writeFile(path.join(__dirname,"testdata/exceldata.xlsx"))

})

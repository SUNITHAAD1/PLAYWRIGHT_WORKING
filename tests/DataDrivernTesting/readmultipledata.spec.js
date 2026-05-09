import {test} from "@playwright/test"
import excel from "exceljs"
import path from "path"

test("read multipledata  -- from row to colum---",async({page})=>{
let book=new excel.Workbook()
await book.xlsx.readFile(path.join(__dirname,"testdata/exceldata.xlsx"))
let sheet= book.getWorksheet("Sheet2")
for(let row=1;row<=sheet.actualRowCount;row++){
    for(let c=1;c<=sheet.actualColumnCount;c++)
    {
       let data=sheet.getRow(row).getCell(c).toString()
        console.log(data)
    }
}
})
test.only("read multipledata  -- from column to row---",async({page})=>{
let book=new excel.Workbook()
await book.xlsx.readFile(path.join(__dirname,"testdata/exceldata.xlsx"))
let sheet= book.getWorksheet("Sheet2")  
  
  for(let c=1;c<=sheet.actualColumnCount;c++) {
     for(let row=1;row<=sheet.actualRowCount;row++){
       let data=sheet.getRow(row).getCell(c).toString()
        console.log(data)
       }
}
})
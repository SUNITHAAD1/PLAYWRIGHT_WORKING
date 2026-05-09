import {test} from "@playwright/test"
import exceljs from "exceljs"
import path from "path"
test.only("Read data from xl",async({page})=>{
    let book=new exceljs.Workbook()
    await book.xlsx.readFile(path.join(__dirname,"testdata/exceldata.xlsx"))
    let sheet=await book.getWorksheet("Sheet1")
    let data=await sheet.getRow(1).getCell(1).toString()
    console.log(data)
})

test("Read data from xl- in another directory",async({page})=>{
    let book=new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname,"../../sunithatestdata/exceldata.xlsx"))
    let sheet=await book.getWorksheet("Sheet1")
    let data=await sheet.getRow(1).getCell(1).toString()
    console.log(data)
})
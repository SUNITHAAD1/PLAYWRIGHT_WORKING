import { Workbook } from "exceljs";

export class Genericutility
{

    static async readdatafromXL()
    {    
    let book= await new Workbook()
    await book.xlsx.readFile("E:/TEKPYRAMID/Desktop/PLAYWRIGHTFILES/tests/AMAZON/amazon.xlsx")
    let sheet=await book.addWorksheet("Sheet1")
    let data=await sheet.getRow(0).getCell(0).toString()
    return data
    }

    
    static async writeDataIntoXL()
    {    
    let book=await new Workbook()
    await book.xlsx.readFile("E:/TEKPYRAMID/Desktop/PLAYWRIGHTFILES/tests/AMAZON/amazon.xlsx")
    let sheet=await book.addWorksheet("Sheet2")
    let data=await sheet.getRow(0).getCell(0).value()
    await book.xlsx.writeFile("E:/TEKPYRAMID/Desktop/PLAYWRIGHTFILES/tests/AMAZON/amazon.xlsx")
    }

    static async randomnumber()
    {
        let randomnumber=Math.floor(Math.random()*1000)+1
        return randomnumber;
    }

}
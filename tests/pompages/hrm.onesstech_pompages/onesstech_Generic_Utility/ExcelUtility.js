import exceljs from "exceljs"
class ExcelUtility
{
    static async getDataFromExcel(sheetname,row,cell)
    {
    const book=new exceljs.Workbook()
    await xlsx.readfile("E:/TEKPYRAMID/Desktop/PLAYWRIGHTFILES/sunithatestdata/exceldata.xlsx");
    const sheet=book.getWorksheet(sheetname)
    let data= sheet.getRow(row).getCell(cell).toString()
        return data
    }

    static async setDataToExcel(sheetname,row,cell,data1)
    {
    const book=new exceljs.Workbook()
    await xlsx.readfile("E:/TEKPYRAMID/Desktop/PLAYWRIGHTFILES/sunithatestdata/exceldata.xlsx");
    const sheet=book.getWorksheet(sheetname)
     let data1=sheet.getRow(row).getCell(cell).value()
    await book.xlsx.writeFile("E:/TEKPYRAMID/Desktop/PLAYWRIGHTFILES/sunithatestdata/exceldata.xlsx")
    }
}export default ExcelUtility
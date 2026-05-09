const ExcelJS = require('exceljs');

async function readExcel(filePath) {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(filePath);
  const sheet = workbook.getWorksheet(1);

  const data = [];
  sheet.eachRow((row, rowNumber) => {
    if (rowNumber > 1) {
      data.push({
        username: row.getCell(1).value,
        password: row.getCell(2).value
      });
    }
  });

  return data;
}

module.exports = { readExcel };
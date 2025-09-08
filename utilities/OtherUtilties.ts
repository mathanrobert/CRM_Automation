import test from "@playwright/test";
import * as XLSX from 'xlsx';
import * as fs from 'fs';
import ExcelJS from 'exceljs'
export class OtherUtilities
{
    /**
       * This utility method will execute the passed method till it returns true  
       *
       * @param fn - The Method that needs to be checked, it must have boolean return variable
       * @param preq - The Prerequsite Method that needs to be executed
       * @param timeout - Time before declare it as fail
       *
       */
    public static async executePromiseFunctionTillTrue( fn: () => any, preq?: ()=> any, timeout?: number): Promise<any> {
        let currentTime = new Date();
        const seconds = timeout || 30;
        const futureTime = new Date(currentTime.getTime() + seconds * 1000);
        while(futureTime>currentTime)
        {
            try
            {         
                await preq?.();   
                let result = await fn();
                if(result)
                {
                    return true;
                }
            }
            catch(error)
            {
                
            }
            currentTime = new Date();
        }
        test.fail();
       }
//_________________________________________________________________________________________________
  /**
 * Function to overwrite D5 and D6 cells in an Excel file with given dates.
 * @param filePath - Path to the Excel file.
 * @param sheetName - Name of the sheet where the cells will be updated.
 * @param date1 - Date value to overwrite cell D5 (in dd/mm/yyyy format).
 * @param date2 - Date value to overwrite cell D6 (in dd/mm/yyyy format).
 */
 public static async overwriteExcelDates(filePath: string, sheetName: string, date1: string, date2: string) {
       
    const canonicalPath = fs.realpathSync(filePath);
      console.log(canonicalPath);
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.readFile(canonicalPath);
      console.log("stDate: "+date1)
      console.log("endDate: "+date2)
      console.log("sheets: "+workbook.worksheets.map(ws => ws.name));
    //   const sheet =  workbook.getWorksheet(sheetName);
    //   sheet.getCell('D5').value = date1;
    //   sheet.getCell('D6').value = date2;
      await workbook.xlsx.writeFile(filePath);
  }
//_________________________________________________________________________________________________


}
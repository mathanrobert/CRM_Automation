import { Locator } from "@playwright/test";
import { chromium, Browser,BrowserContext , Page } from '@playwright/test';
import fs from 'fs';
import * as XLSX from 'xlsx';

export class PlaywrightUtilities
{
  
public static async ReadExcel(filePath: string, sheetName?: string): Promise<any[]> {
        try {
            // Check if file exists
            if (!fs.existsSync(filePath)) {
                throw new Error(`Excel file not found at path: ${filePath}`);
            }

            // Read the Excel file
            const workbook = XLSX.readFile(filePath);

            // If no sheet name provided, use first sheet
            const sheet = sheetName || workbook.SheetNames[0];

            // Check if sheet exists
            if (!workbook.SheetNames.includes(sheet)) {
                throw new Error(`Sheet "${sheet}" not found in Excel file. Available sheets: ${workbook.SheetNames.join(', ')}`);
            }

            // Get worksheet
            const worksheet = workbook.Sheets[sheet];

            // Convert to JSON
            const data = XLSX.utils.sheet_to_json(worksheet);
            return data;
        } catch (error) {
            console.error(`Error reading Excel file: ${error}`);
                               throw error;
        }
    }

/**
   * Playwright utility method that will clear, type string and press enter
   *
   * @param locator - Playwright Locator
   * @param input - Input string to be typed
   *
   */


  public static async clearAndEnterTextInInputBox(locator: Locator, input: string)
    {
        await locator.clear();
        await locator.fill(input);
        await locator.press('Enter');
    }
//_________________________________________________________________________________________________
/**
   * Playwright utility that will create Playwright, Context and Page and return the Page
   * @remarks
   * The Method will create Edge Browser, create Context with Auth file(if present) and use it create the page 
   * The Auth file will skip the login step, if the session is still valid
   * @param user - File name in folder playwright/.auth/
   *
   */

    public static async setupPage(user: String, headless?: boolean )
     {
        let authFileLocation = "playwright/.auth/"+user+".json";
        
        let browser = await chromium.launch({headless: headless || false, channel: 'msedge'});
        let context: BrowserContext;
        if(fs.existsSync(authFileLocation))
          {
             context = await browser.newContext({storageState:authFileLocation, viewport :{width: 1280, height: 720}, deviceScaleFactor: 0.5});
          }
        else{
             context = await browser.newContext({viewport :{width: 1920, height: 1080}, deviceScaleFactor: 0.5});
          }
        let page = await context.newPage();
        await page.setDefaultTimeout(10000);
        await page.setDefaultNavigationTimeout(30000);
      
      
        return page;
   
   }
//_________________________________________________________________________________________________
/**
   * This method will call get API call using browser session
   *
   * @param page - Playwright's Page instance
   * @param apiURL - Api URL
   *
   */
   public static async getApiCall(page: Page,apiURL: string)
   {
        return await (await page.context().request.get(apiURL)).json();

   }
//_________________________________________________________________________________________________
/**
   * This method will call delete API call using browser session
   *
   * @param page - Playwright's Page instance
   * @param apiURL - Api URL
   *
   */
   public static async deleteApiCall(page: Page,apiURL: string)
   {
        return await page.context().request.delete(apiURL);
        
   }
//_________________________________________________________________________________________________
   /**
      * This method will call Patch API call using browser session
      *
      * @param page - Playwright's Page instance
      * @param apiURL - Api URL
      * @param data - data for the patch request
      */
      public static async patchApiCall(page: Page,apiURL: string, data: string)
      {
           return await page.context().request.patch(apiURL,{data:data});
           
      }
//_________________________________________________________________________________________________

/**
   * Playwright utility method that will hover and click an element
   *
   * @param page - Playwright's Page instance
   * @param locator - Identifier (CSS Selector or Xpath)
   *
   */
   public static async hoverAndClick(page: Page,locator: string)
   {
     await page.locator(locator).first().hover();
     await page.waitForTimeout(1000);
     await page.locator(locator).first().click();
        
   }
//_________________________________________________________________________________________________
   
   /**
      * Playwright utility method that will hover and click an element and click another element if it is present
      *
      * @param page - Playwright's Page instance
      * @param locator - Identifier (CSS Selector or Xpath)
      *
      */
      public static async hoverAncClickElementAndClickAnotherElementIfPresent(page: Page,hoverLocator: string,clickLocator: string)
      {
        await page.locator(hoverLocator).first().hover();
        await page.locator(hoverLocator).first().click();
      try
         {
         await page.locator(clickLocator).first().click();
         }
         catch(e)
         {
            
         }
           
      }
//_________________________________________________________________________________________________

   /**
      * Playwright utility method that will zoom out to 90%
      *
      * @param page - Playwright's Page instance
      * @remarks Refresh page will reset it and best to reset the zoom as click action may fail if using this zoom out function 
      *
      */
public static async setZoomSizeTo90Percent(page: Page)
{        
   await page.evaluate(()=> {
      (document.body.style as any).zoom = '90%';
   })
}
//_________________________________________________________________________________________________


}
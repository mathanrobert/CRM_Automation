import {Page} from "playwright";
import {  expect } from "@playwright/test";
import { PRSCommonActions } from "./PRSCommonActions";
export class PRSHomePage extends PRSCommonActions
{
    constructor(prspage : Page)
    {
        super(prspage);
    }
    private breadCrumbText = '[data-id="appBreadCrumbText"]';
    private signinButton = '//button[@data-id="okButton"]';
    /**
       * This method will check if PRS portal has been logged in successfully by checking the title, the Breadcrumb's Text in top left corner
       * and it will handle sign in, if the PRS app prompts its 
       *
       *
       */
    async checkPageTitle()
    {   
        try
        { 
        await this.prspage.locator(this.breadCrumbText).waitFor({timeout: 50000});
        await this.prspage.locator(this.signinButton).waitFor({timeout: 5000});
        await this.prspage.locator(this.signinButton).click(); 
        }
        catch(error)
        {
           
        }
        finally
        {
            await this.prspage.locator(this.breadCrumbText).waitFor({timeout: 5000});
        }
        await expect(this.prspage.locator(this.breadCrumbText)).toHaveText('PRS Platform',{ timeout: 60_000 });
        return this;
    }
//_________________________________________________________________________________________________
}
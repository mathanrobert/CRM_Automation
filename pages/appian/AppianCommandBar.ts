
import {Page} from "playwright";
import { PlaywrightUtilities } from "../../utilities/PlaywrightUtilities";
export class AppianCommandBar
{
    constructor(appianPage : Page)
    {
        this.appianPage = appianPage;
    }
    private appianPage : Page;
    private commandBarBaseXML = '//ul[@data-lp-id]//span/span';
/**
   * This is a common method for Clicking the Menu in Command Bar 
   *
   * @remarks
   * 
   * This is primarily used by other Methods in the class, thats why it has been marked as private
   * @param command - Command name
   *
   */
    private async clickCommand(command: string)
    {
        await this.appianPage.getByRole('menuitem',{ name: command, exact: true  }).nth(0).hover();
        await this.appianPage.waitForTimeout(2000);
        await this.appianPage.getByRole('menuitem',{ name: command, exact: true  }).nth(0).click();
    }
//_________________________________________________________________________________________________
/**
   * This is a common method for Clicking the buttons in Command Bar 
   *
   * @remarks
   * 
   * This is primarily used by other Methods in the class, thats why it has been marked as private
   * @param command - Command name
   *
   */
 private async clickCommandButton(command: string)
 {
     // await this.appianPage.locator(this.commandBarBaseXML+"[text()='"+command+"']").nth(0).click({timeout: 120000});
     await this.appianPage.getByRole('button',{ name: command, exact: true }).nth(0).click({timeout: 120000});
 }
//_________________________________________________________________________________________________
/**
   * This is method will click the Save and Button button in Command Bar 
   *
   */
    async saveAndClose()
    {
        await this.clickCommand('Save & Close');
    }
//_________________________________________________________________________________________________
/**
   * This is method will click the New button in Command Bar 
   *
   */
    async new()
    {
        await this.clickCommand('New');
    }
//_________________________________________________________________________________________________
/**
   * This is method will click the Activate button in Command Bar 
   *
   */
    async activate()
    {
        await this.clickCommand('Activate');
    }
//_________________________________________________________________________________________________
    /**
   * This is method will click the Deactivate button in Command Bar 
   *
   */
     async deactivate()
    {
        await this.clickCommand('Deactivate');
    }
//_________________________________________________________________________________________________
    /**
   * This is method will click the Save button in Command Bar 
   *
   */
     async save()
    {
        await this.clickCommand('Save (CTRL+S)');
    }
//_________________________________________________________________________________________________
    /**
   * This is method will click the Refresh button in Command Bar 
   *
   */
     async refresh()
    {
        await this.clickCommand('Refresh');
    }  
//_________________________________________________________________________________________________
    /**
   * This is method will click the New User button in Command Bar 
   *
   */
     async newPFIUser()
    {
        await this.clickCommand('New PFI User');
    }
//_________________________________________________________________________________________________
 /**
   * This is method will click the back button in Command Bar 
   *
   */
  async back()
  {
      await this.clickCommandButton('Press Enter to go back.');
  }
//_________________________________________________________________________________________________
    /**
   * This is method will click the Approve button in Command Bar 
   *
   */
     async approve()
     {
         await this.clickCommand('Approve');
     }  
//_________________________________________________________________________________________________

}

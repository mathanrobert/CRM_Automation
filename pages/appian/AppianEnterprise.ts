import {Page} from "playwright";
import { expect } from "@playwright/test";
import { TestData } from "../../utilities/TestData";
import { RoleLocator } from "../../utilities/CustomTypes";
import { AppianCommonActions } from "./AppianCommonActions";
import { Console } from "console";

export class AppianEnterprise extends AppianCommonActions
{
    
    constructor(appianPage : Page)
    {
        super(appianPage);
    }

  
    private Search_Enterprise : RoleLocator =['textbox', {name:'Search Enterprises'}];
    private Search_Button : RoleLocator =['button', {name:'SEARCH'}];
    private Search_Industry : RoleLocator =['cell', {name:'Wireless Telecommunication'}];
    private Document_Heading = 'Documents For Chosen Enterprise';
    private Missing_Details='Please enter additional enterprise information required for IA projects';
    private Missing_Documents='Missing Required Documents';
    
    async selectEnterprise(data : TestData){
        await this.appianPage.waitForTimeout(5000);
        await this.appianPage.getByRole(...this.Search_Enterprise).fill(data.enterpriseName); 
        await this.appianPage.getByRole(...this.Search_Button).nth(1).click(); 
        await this.appianPage.waitForTimeout(8000);
        await this.appianPage.getByRole('cell',{name:data.industry}).click();
        if (!expect(await this.appianPage.getByText(this.Missing_Details))){
        console.log('Enterprise details are present '); 
        await this.appianPage.getByText(this.Document_Heading).click();
        await this.appianPage.keyboard.press('Enter');
        await this.appianPage.keyboard.press('Enter');
    if (expect(await this.appianPage.getByText(this.Missing_Details))){
    console.log('Documments missing for the selected Enterprise');
    process.exit(1);
    }//End of inner if condition
        }//end of if condition
    await this.clickNextButton();

    }
}

import {Page} from "playwright";
import { expect } from "@playwright/test";
import { TestData } from "../../utilities/TestData";
import { RoleLocator } from "../../utilities/CustomTypes";
import { AppianCommonActions } from "./AppianCommonActions";
import { Console } from "console";

export class AppianFundingAgreement extends AppianCommonActions
{
    
    constructor(appianPage : Page)
    {
        super(appianPage);
    }

  
    private Search_Agreement : RoleLocator =['textbox', {name:'Search Funding Agreements'}];
    private Search_Button : RoleLocator =['button', {name:'SEARCH'}];
    private Select_Agreement : RoleLocator =['cell', {name:'OPEN'}];
   
   
    async selectFundingAgreement(data : TestData){
        await this.appianPage.waitForTimeout(5000);
        await this.appianPage.getByRole(...this.Search_Agreement).fill(data.Funding_Agreement_Name); 
        await this.appianPage.getByRole(...this.Search_Button).nth(1).click(); 
        await this.appianPage.waitForTimeout(5000);
        await this.appianPage.getByText(data.FA_Contract_Date).nth(0).click();
        await this.clickNextButton();

    }
}

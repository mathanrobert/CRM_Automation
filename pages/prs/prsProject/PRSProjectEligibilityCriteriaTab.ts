import { expect } from "@playwright/test";
import {Page} from "playwright";
import { ECList, ECs, RoleLocator } from "../../../utilities/CustomTypes";
import { PlaywrightUtilities } from "../../../utilities/PlaywrightUtilities";
import { TestData } from "../../../utilities/TestData";
import { PRSCommonActions } from "../PRSCommonActions";

export class PRSProjectEligibilityCriteriaTab extends PRSCommonActions
{
    constructor(prspage : Page)
    {
        super(prspage);
    }

    private ECTableRegion: RoleLocator = ['region', { name: 'Eligibility Criteria' }] ;
    private CriteriaCol = "(//div[text()='Criteria No']/../div/i)[1]";

    /**
   * This method will set all the EC's under Tranche to disabled status
   *
   * @param tranche - Tranche A/B/C
   *
   */
 async setAllECtoDisabled(tranche: string)
 {
    await this.prspage.getByRole(...this.ECTableRegion).locator('//span[contains(text(),"'+tranche+'")]/../preceding-sibling::div/span').click();
    
    await this.prspage.getByRole('gridcell', { name: 'Enabled' }).first().click();
    for(var i=0;i<24;i++)
    {
    await this.prspage.keyboard.press("D");
    await this.prspage.waitForTimeout(500);
    await this.prspage.keyboard.press("Enter");
    await this.prspage.waitForTimeout(500);
    }
    await this.prsCommandBar.save();
    await this.prspage.waitForTimeout(5000);
 }
//_________________________________________________________________________________________________

    /**
   * This method will set the EC under Tranche to disabled status
   * Works only if the Exact EC value is passed
   *
   * @param ec - Eligibilty Criteria
   * @param status - Status to set, Enabled/Disabled
   *
   */
 async setECStatus(ec: ECs, status: "Enabled"|"Disabled")
 {
     await PlaywrightUtilities.hoverAndClick(this.prspage,this.CriteriaCol);
     await this.prspage.waitForTimeout(1000);
     await this.prspage.locator(this.CriteriaCol).first().click();
     await this.prspage.getByRole('menuitem', { name: 'Filter by' }).click({timeout: 15000});
     await this.prspage.getByRole('textbox', { name: 'Filter by value' }).fill(ec);
     await this.prspage.getByRole('button', { name: 'Apply' }).click();
     if(status==="Disabled")
     {
     await expect(this.prspage.getByRole('gridcell', { name: 'Enabled' })).toHaveCount(1,{timeout: 10000});
     await this.prspage.getByRole('gridcell', { name: 'Enabled' }).click();
     await this.prspage.getByRole('button', { name: 'Toggle Dropdown' }).click();
     await this.prspage.getByRole('option', { name: 'Disabled' }).click();
    }
    else
    {
    await expect(this.prspage.getByRole('gridcell', { name: 'Disabled' })).toHaveCount(1,{timeout: 10000});
    await this.prspage.getByRole('gridcell', { name: 'Disabled' }).click();
    await this.prspage.getByRole('button', { name: 'Toggle Dropdown' }).click();
    await this.prspage.getByRole('option', { name: 'Enabled' }).click();
    }
    //span[text()="ECR-004"]/../../div[5]

 }
//_________________________________________________________________________________________________


}
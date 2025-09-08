import { expect } from "@playwright/test";
import {Page} from "playwright";
import { PlaywrightUtilities } from "../../../utilities/PlaywrightUtilities";
import { TestData } from "../../../utilities/TestData";
import { PRSCommonActions } from "../PRSCommonActions";

export class PRSProjectReportsTab extends PRSCommonActions
{
    constructor(prspage : Page)
    {
        super(prspage);
    }
//_________________________________________________________________________________________________
/**
   * This method will expand the Tranche Reports section
   *
   */
    public async expandTrancheAReports()
    {
        await this.prspage.getByRole('grid').locator('span').first().click();
    }
//_________________________________________________________________________________________________
/**
   * This method will approve the Tranche Report under the expanded section
   *
   */

    public async approve1stInclusionReport()
    {
        await this.prspage.getByRole('grid', { name: 'Report View By ECR' }).getByLabel('Navigate').hover();     
        await this.prspage.getByRole('grid', { name: 'Report View By ECR' }).getByLabel('Navigate').click();
        await this.prspage.getByRole('grid', { name: 'Report View By ECR' }).getByLabel('Navigate').getByRole('button').hover();
        await this.prspage.getByRole('grid', { name: 'Report View By ECR' }).getByLabel('Navigate').getByRole('button').click();
        await this.prsCommandBar.approve();
        await this.prspage.getByRole('button', { name: 'Approve' }).click();
        await this.prsCommandBar.back();

    }
//_________________________________________________________________________________________________
}
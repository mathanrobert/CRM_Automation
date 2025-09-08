import { expect } from "@playwright/test";
import {Page} from "playwright";
import { PlaywrightUtilities } from "../../../utilities/PlaywrightUtilities";
import { TestData } from "../../../utilities/TestData";
import { PRSCommonActions } from "../PRSCommonActions";

export class PRSProjectProjectTeamTab extends PRSCommonActions
{
    constructor(prspage : Page)
    {
        super(prspage);
    }
    private projectTeamNameHeading = '//div/h2';
    private projectTeamRolePara = '//div/h2/following-sibling::p'
    private teamFrame = '//iframe[@title="Team List"]';
    
/**
   * This method will validate Project Team details in Project Team tab
   *
   * @remarks
   *   
   * @param name - OL Name
   * @param role - OL Role
   *
   */
    async validateProjectTeamInfo(name: string, role: string)
    {        
        const iframeLocator = this.prspage.frameLocator(this.teamFrame);
        await expect(iframeLocator.locator(this.projectTeamNameHeading)).toHaveText(name);
        await expect(iframeLocator.locator(this.projectTeamRolePara)).toHaveText(role);
    }
//_________________________________________________________________________________________________
}
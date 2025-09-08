import { expect } from "@playwright/test";
import {Page} from "playwright";
import { PlaywrightUtilities } from "../../../utilities/PlaywrightUtilities";
import { TestData } from "../../../utilities/TestData";
import { PRSCommonActions } from "../PRSCommonActions";
import { PRSApiURLs } from "../../../constants/ApiURL";

export class PRSProjectDetailTab extends PRSCommonActions
{
    constructor(prspage : Page)
    {
        super(prspage);
    }

    private opsIDInputBox = '//input[@aria-label="Operation ID"]';
    private projectNameInputBox = '//input[@aria-label="Project Name"]';
    private pfiInputBox = '//div[@data-id="prs_pfiname.fieldControl_container"]//input';
    private stageDD = '//div[@data-id="prs_stage"]//input';
    private mandateLetterDate = '//div[@data-id="prs_mandateletterdate.fieldControl._datecontrol-date-container"]//input';
    private riskSharingAgreementSigningDate = '//div[@data-id="prs_risksharingagreementsigningdate.fieldControl._datecontrol-date-container"]//input';

/**
   * This method will check if given Stage name availabel as selectable option in Project Details Tab's Stage Drop down
   *   
   * @remarks
   * if expectedAvailable is set as false, it will check no match message is displayed
   * @param name - Stage Name
   * @param expectedAvailable - expected to available or not
   *
   */
    async isStageNameAvailable(name: string, expectedAvailable: boolean)
    {
        await this.prspage.locator(this.stageDD).click();
        await this.prspage.locator(this.stageDD).fill(name)
        if(expectedAvailable)
        {
        await expect(this.prspage.getByRole('option', { name: name })).toHaveCount(1);
        }
        else
        {
            await expect(this.prspage.getByRole('option', { name: "**no match**" })).toHaveCount(1);
            await expect(this.prspage.getByRole('option', { name: name })).toHaveCount(0);
        }
    }
//_________________________________________________________________________________________________

/**
   * This method will de-associate the Ops ID, if it is been assoicated to any project, through API
   *
   * @remarks
   * 
   * This was created by observing the network log of the browser, 
   * In event of failure, don't log bug but check if you are able to add and delete an ops id through UI
   *   
   * @param OpsID - Ops ID
   *
   */
    async deleteTestOpsIDIfUsedByApi(OpsID: string)
    {
        try {
            const getResponse = await PlaywrightUtilities.getApiCall(this.prspage, process.env.PRSURL+PRSApiURLs.PRSOperationsOpsIDURLStart+OpsID+PRSApiURLs.PRSOperationsOpsIDURLEnd);
            const prs_operationsid = getResponse.value[0].prs_operationsid;
            await PlaywrightUtilities.deleteApiCall(this.prspage,process.env.PRSURL+PRSApiURLs.PRSOperationsOpsIDDeleteURL+"("+prs_operationsid+")");
        }
        catch(error)
        {
        
        }
    }
//_________________________________________________________________________________________________

/**
   * This method will input the project details tab, Saves and Refresh the page 
   * @remarks 
   * @param data - Test data 
   *
   */
    async fillProjectDetails(data: TestData)
    {
        await this.prspage.locator(this.projectNameInputBox).fill(data.ProjectName);
        await this.dropDownSelectOption(this.pfiInputBox,data.ProjectPFI);
        await this.dropDownSelectOption(this.stageDD,data.ProjectStage);
        await this.prspage.locator(this.mandateLetterDate).fill(data.MandateLetterDate);
        await this.prspage.locator(this.riskSharingAgreementSigningDate).fill(data.RiskSharingAgreementSigningDate);
        await this.prsCommandBar.save();
        await this.prsCommandBar.refresh();
    }
//_________________________________________________________________________________________________
/**
   * This method will check the Ops ID value in Project's Detail Tab
   *
   * @remarks
   * 
   * Due to async nature of PRS application, page need to be refreshed before Ops ID Input field is displayed
   *   
   * @param OpsID - Ops ID
   *
   */
    async awaitForOpsID(OpsID: string)
    {
        await this.refreshAndCheckIfElementIsVisible(this.opsIDInputBox,30);
        await expect(this.prspage.locator(this.opsIDInputBox)).toHaveValue(OpsID);
    }
//_________________________________________________________________________________________________

}
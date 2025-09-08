import {Page} from "playwright";
import {  expect } from "@playwright/test";
import {PlaywrightUtilities} from "../../utilities/PlaywrightUtilities"
import {InputTextGenerators} from "../../utilities/InputTextGenerators"
import { PRSCommonActions } from "./PRSCommonActions";
export class PRSStagePage extends PRSCommonActions
{
    constructor(prspage : Page)
    {
        super(prspage);
    }
    
    private stageNameInputBox = '//*[@aria-label="Stage Name"]';
    private startDateInputBox = '//*[@aria-label="Date of Start Date"]';
    private endDateInputBox = '//*[@aria-label="Date of End Date"]';
    private firstRowName_Stage = this.firstRowBaseXpath + '[@col-id="prs_name"]'+this.firstRowBaseXpathAppend;
    private firstRowStatus_Stage = this.firstRowBaseXpath + '[@col-id="prs_status"]'+this.firstRowBaseXpathAppend;

/**
   * This method will create Stage in PRS application for given start and end date
   *
   * @param name - Stage Name
   * @param stDate - Start Date of Stage
   * @param endDate - End Date of Stage
   *
   */
    async createStageWithDates(name : string,stDate : string,endDate : string)
    {
        await this.prspage.locator(this.stageNameInputBox).fill(name);
        await this.prspage.locator(this.startDateInputBox).fill(stDate);
        await this.prspage.locator(this.endDateInputBox).fill(endDate);
    }
//_________________________________________________________________________________________________

/**
   * This method will create Stage in PRS application without start or end date
   *
   * @param name - Stage Name
   *
   */
    async createStage(name : string)
    {
        await this.prspage.locator(this.stageNameInputBox).fill(name);
    }
//_________________________________________________________________________________________________

/**
   * This method will validate first row of PFI Stage table
   * @remarks
   * Only PFI Stage's Name, Status, Start and End date are validated
   * @param name - Stage Name
   * @param status - Stage Status
   * @param startDate - Stage Start date
   * @param endDate - Stage End date
   *
   */
    async validateFirstRowValues(name : string, status : string, startDate : string, endDate : string)
    {
        await expect(this.prspage.locator(this.firstRowName_Stage)).toHaveText(name);
        await expect(this.prspage.locator(this.firstRowStatus_Stage)).toHaveText(status+status);
        await expect(this.prspage.locator(this.firstRowStartDate)).toHaveText(startDate+startDate);
        await expect(this.prspage.locator(this.firstRowEndDate)).toHaveText(endDate+endDate);
    }
//_________________________________________________________________________________________________

}
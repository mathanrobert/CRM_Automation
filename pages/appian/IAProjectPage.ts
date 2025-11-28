import {Page} from "playwright";
import { expect } from "@playwright/test";
import { TestData } from "../../utilities/TestData";
import { RoleLocator } from "../../utilities/CustomTypes";
import { AppianCommonActions } from "./AppianCommonActions";

export class IAProjectPage extends AppianCommonActions
{
    
    constructor(appianPage : Page)
    {
        super(appianPage);
    }

    private plannedStartYear : RoleLocator = ['textbox', {name:'Planned Start Year'}];
    private plannedStartMonth = "'-- Select Month --'";
    private typeMonth : RoleLocator = ['textbox', { name: 'Search'}];
    private plannedStartDate : RoleLocator = ['textbox', {name:'Planned Start Date'}];
    private plannedEndDate : RoleLocator = ['textbox', {name:'Planned End Date'}];
    private projectProspective : RoleLocator = ['textbox', {name:'Project Prospective'}];
    private submitBtn : RoleLocator =['button', {name:'Submit'}];
    private monthWarning = 'EmbeddedApp_WrapperDiv'

    async pipelineConception(data : TestData){
        await this.appianPage.waitForTimeout(5000);
        expect(this.appianPage.locator("//h1")).toContainText('Pipeline Conception');
        console.log("Submitting Pipeline conception task");
        //await this.appianPage.pause();
        console.log(data.ProjectProspective);
        await this.appianPage.getByRole(...this.projectProspective).fill(data.ProjectProspective);
        console.log(data.PlannedStartYear);
        await this.appianPage.getByRole(...this.plannedStartYear).click();
        await this.appianPage.getByRole(...this.plannedStartYear).fill(data.PlannedStartYear);
        console.log(data.PlannedStartMonth);
        await this.appianPage.locator(this.plannedStartMonth).click();
        await this.appianPage.getByRole(...this.typeMonth).nth(1).fill(data.PlannedStartMonth);
        await this.appianPage.getByText(data.PlannedStartMonth).nth(2).click();
        await this.appianPage.waitForTimeout(2000);
        await expect(this.appianPage.getByTestId(this.monthWarning)).toContainText('The month should match the Planned Start Month');
        console.log("Month warning verified");
        console.log(data.PlannedStartDate);
        await this.appianPage.getByRole(...this.plannedStartDate).fill(data.PlannedStartDate);
        console.log(data.PlannedEndDate);
        await this.appianPage.getByRole(...this.plannedEndDate).fill(data.PlannedEndDate);
        console.log("Submitting the task"); 
        // pause to allow manual inspection if run interactively
        await this.appianPage.pause();
        await this.appianPage.getByRole(...this.submitBtn).dblclick();
        await this.appianPage.waitForTimeout(10000);
        await expect(this.appianPage.getByText('Good Morning, ASB')).toBeVisible();
    }
}

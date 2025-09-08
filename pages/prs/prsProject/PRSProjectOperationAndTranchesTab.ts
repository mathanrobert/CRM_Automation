import { expect } from "@playwright/test";
import {Page} from "playwright";
import { OtherUtilities } from "../../../utilities/OtherUtilties";
import { PlaywrightUtilities } from "../../../utilities/PlaywrightUtilities";
import { TestData } from "../../../utilities/TestData";
import { PRSCommonActions } from "../PRSCommonActions";
import { PRSNavigationTab } from "../PRSNavigationTab";

export class PRSProjectOperationAndTranchesTab extends PRSCommonActions
{
    constructor(prspage : Page)
    {
        super(prspage);
    }
    private opsIDInputBox = '//input[@aria-label="Enter Operation ID"]';
    private opsIDLabel = '//div[@title="Enter Operation ID"]/label';
    private dialogBoxCheckBox = '//div[@role="dialog"]//i';
    private dialogBoxOkButton = '//div[@role="dialog"]//span/span/span';
    private trancheANavigationDiv = '(//*[@data-id="Tranches_NestedGrid_container"]//div[@role="row"][2]/descendant::*[not(child::div)])[last()]';
    private trancheBNavigationDiv = '(//*[@data-id="Tranches_NestedGrid_container"]//div[@role="row"][3]/descendant::*[not(child::div)])[last()]';
    private trancheANavigationButton = '(//*[@data-id="Tranches_NestedGrid_container"]//div[@role="row"][2]/descendant::*[not(child::button)])[last()]';
    private trancheBNavigationButton = '(//*[@data-id="Tranches_NestedGrid_container"]//div[@role="row"][3]/descendant::*[not(child::button)])[last()]';

/**
   * This method will enter Ops ID in PRS Project's Ops and Tranche Tab
   *
   * @param OpsID - Ops ID
   *
   */
    async enterOpsID(OpsID: string)
    {
        await this.prspage.locator(this.opsIDInputBox).clear();
        await this.prspage.locator(this.opsIDInputBox).fill(OpsID);
        await this.prspage.locator(this.opsIDLabel).click();        
    }
//_________________________________________________________________________________________________
/**
   * This method will add Ops ID to PRS Project
   *
   * @param OpsID - Ops ID
   *
   */
    async enterAndAddOpsID(OpsID: string)
    {
        await this.enterOpsID(OpsID);
        await this.prspage.locator(this.dialogBoxCheckBox).click({timeout: 15000}); 
        await this.prspage.waitForTimeout(4000);
        await this.prspage.locator(this.dialogBoxOkButton).click(); 
        await this.prspage.waitForTimeout(2000);
        await this.prsCommandBar.save();
    }
//_________________________________________________________________________________________________
/**
   * This method will refresh and navigate back to PRS Project's Ops and Tranche Tab
   *
   * @remarks 
   *Refreshing will take to details tab.
   */
    async refreshAndNavigateBackTOOperationAndTrancheTab()
    {
        await this.prspage.waitForTimeout(1000);
        await this.prsCommandBar.refresh();
        await this.prspage.waitForTimeout(1000);
        const prsNavigationTab = new PRSNavigationTab(this.prspage);
        await prsNavigationTab.navigateProjectSubTabOperationAndTranches();
        await this.prspage.waitForTimeout(5000);
    }
//_________________________________________________________________________________________________
/**
   * This method will refresh and check check if Tranche A and B are getting listed in Ops tab
   *
   * @remarks
   * This method works only if Ops ID used has least two tranches
   *
   */
    async awaitForTrancheToBeListed()
    {
        await OtherUtilities
                .executePromiseFunctionTillTrue(
                    () => this.prspage.locator(this.trancheANavigationButton).isVisible(),
                    () => this.refreshAndNavigateBackTOOperationAndTrancheTab(),
                    300
                    );
        await OtherUtilities
                .executePromiseFunctionTillTrue(
                    () => this.prspage.locator(this.trancheBNavigationButton).isVisible(),
                    () => this.refreshAndNavigateBackTOOperationAndTrancheTab(),
                    300
                    );
    }
//_________________________________________________________________________________________________
/**
   * This method will check check if Tranche A and B are getting listed in Ops tab
   *
   * @remarks
   * This method works only if Ops ID used has least two tranches
   *
   */
    async trancheAandBShouldBeListed()
    {
        await expect(this.prspage.locator(this.trancheANavigationButton)).toBeVisible();
        await expect(this.prspage.locator(this.trancheBNavigationButton)).toBeVisible();
    }
//_________________________________________________________________________________________________
/**
   * This method will select and open the Tranceh A
   *
   * 
   */
    async selectAndOpenTrancheA()
    {
        await PlaywrightUtilities.hoverAncClickElementAndClickAnotherElementIfPresent(this.prspage,this.trancheANavigationDiv,this.trancheANavigationButton)
    }
//_________________________________________________________________________________________________
/**
   * This method will select and open the Tranceh A
   *
   * 
   */
    async selectAndOpenTrancheB()
    {
        await PlaywrightUtilities.hoverAncClickElementAndClickAnotherElementIfPresent(this.prspage,this.trancheBNavigationDiv,this.trancheBNavigationButton)
    }
//_________________________________________________________________________________________________

}
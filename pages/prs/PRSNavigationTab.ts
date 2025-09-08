import {Page} from "playwright";
import { NavigationLabelTexts } from "../../constants/labelText";
import { PlaywrightUtilities } from "../../utilities/PlaywrightUtilities";
export class PRSNavigationTab
{
    constructor(prspage : Page)
    {
        this.prspage = prspage;
    }
    private prspage : Page;
    private leftNavBaseXML = "//*[@id='siteMapPanelBodyDiv']//span";
    private projectSubTabProjectDetails = "//li[@aria-label='Project Details']"
    private projectSubTabOperationAndTranches = "//li[@aria-label='Operation and Tranches']"
    private projectSubTabProjectTeam = "//li[@aria-label='Project Team']"
    private projectSubTabDocuments = "//li[@aria-label='Documents']"
    private projectSubTabEligibilityCriteria = "//li[@aria-label='Eligibility Criteria']"
    private projectSubTabReports = "//li[@aria-label='Reports']"
    
    /**
       * This method will navigate to PRS portal's dashboard page
       */
    async navigateToDashboard()
    {
        await this.prspage.locator(this.leftNavBaseXML+"[text()='"+NavigationLabelTexts.Dashboard+"']").click();
    }
//_________________________________________________________________________________________________
    /**
       * This method will navigate to PRS portal's PFI page
       */
    async navigateToPFI()
    {
        await this.prspage.locator(this.leftNavBaseXML+"[text()=\""+NavigationLabelTexts.PFI+"\"]").click();
    }
//_________________________________________________________________________________________________
    /**
       * This method will navigate to PRS portal's Project page
       */
async navigateToProjects()
    {
        await this.prspage.locator(this.leftNavBaseXML+"[text()='"+NavigationLabelTexts.Projects+"']").click();
    }
//_________________________________________________________________________________________________
    /**
       * This method will navigate to PRS portal's Stage page
       */    
async navigateToStages()
    {
        await this.prspage.locator(this.leftNavBaseXML+"[text()='"+NavigationLabelTexts.Stages+"']").click();
    }
//_________________________________________________________________________________________________
    /**
       * This method will navigate to PRS portal's Project page's Details Sub Tab
       */
    async navigateProjectSubTabProjectDetails()
    {
        await PlaywrightUtilities.hoverAndClick(this.prspage,this.projectSubTabProjectDetails)
    }
//_________________________________________________________________________________________________
    /**
       * This method will navigate to PRS portal's Project page's Operations And Tranches Sub Tab
       */
async navigateProjectSubTabOperationAndTranches()
    {
        await PlaywrightUtilities.hoverAndClick(this.prspage,this.projectSubTabOperationAndTranches)
    }
//_________________________________________________________________________________________________
    /**
       * This method will navigate to PRS portal's Project page's Team Sub Tab
       */
async navigateProjectSubTabProjectTeam()
    {
        await PlaywrightUtilities.hoverAndClick(this.prspage,this.projectSubTabProjectTeam);
    }
//_________________________________________________________________________________________________
    /**
       * This method will navigate to PRS portal's Project page's Documents Sub Tab
       */
async navigateProjectSubTabDocuments()
    {
        await PlaywrightUtilities.hoverAndClick(this.prspage,this.projectSubTabDocuments);
    }
//_________________________________________________________________________________________________
    /**
       * This method will navigate to PRS portal's Project page's Eligibilty Criteria Sub Tab
       */
async navigateProjectSubTabEligibilityCriteria()
    {
        await PlaywrightUtilities.hoverAndClick(this.prspage,this.projectSubTabEligibilityCriteria);
    }
//_________________________________________________________________________________________________
    /**
       * This method will navigate to PRS portal's Project page's Report Sub Tab
       */
async navigateProjectSubTabReports()
    {
        await PlaywrightUtilities.hoverAndClick(this.prspage,this.projectSubTabReports);
    }
//_________________________________________________________________________________________________
    
}
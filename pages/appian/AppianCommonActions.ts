import {Page} from "playwright";
import test, {  expect } from "@playwright/test";
import {PlaywrightUtilities} from "../../utilities/PlaywrightUtilities"
import {MessageBoxTexts} from "../../constants/MessageBoxTexts"
import { AppianCommandBar } from "./AppianCommandBar";
import { RoleLocator } from "../../utilities/CustomTypes";
import { TestData } from "../../utilities/TestData";

export class AppianCommonActions
{
    constructor(appianPage : Page)
    {
        this.appianPage = appianPage;
        this.appianCommandBar = new AppianCommandBar(this.appianPage);
       
         }
    protected appianPage : Page;
    protected appianCommandBar : AppianCommandBar;
    

    
    
    protected searchInputBox = '//input[starts-with(@data-id,"quickFind_text_")]';
    protected firstRowBaseXpath = "(//*[@data-id='grid-container']//div[@role='row'])[2]/div"
    protected firstRowBaseXpathAppend = '//*[text() and not(@hidden)]';
    protected firstRowRecord = this.firstRowBaseXpath+"[2]//a";    
    protected firstRowName = this.firstRowBaseXpath + '[@col-id="name"]'+this.firstRowBaseXpathAppend;
    protected firstRowEndDate = this.firstRowBaseXpath + '[@col-id="prs_enddate"]'+this.firstRowBaseXpathAppend;
    protected firstRowStartDate = this.firstRowBaseXpath + '[@col-id="prs_startdate"]'+this.firstRowBaseXpathAppend;
    protected firstRowCountry = this.firstRowBaseXpath + '[@col-id="prs_country"]'+this.firstRowBaseXpathAppend;
    protected firstRowStatus = this.firstRowBaseXpath + '[@col-id="statecode"]'+this.firstRowBaseXpathAppend;    
    protected tableHeaderDD = '//h1//span[@data-automationid="splitbuttonprimary"]';
    protected tableInactiveDDOption = "//span[@data-automationid='splitbuttonprimary']/label[starts-with(text(),'Inactive ')]";
    protected messageBoxTitle = this.messageBoxXpath("title_id");
    protected messageBoxDescription = this.messageBoxXpath("description_id");
    protected messageBoxMessage = this.messageBoxXpath("message_id");
    protected messageBoxOk = this.messageBoxXpath("ok_id");
    protected messageBoxCancel = this.messageBoxXpath("cancel_id");
    private button_IAProject: RoleLocator=['button', { name: 'Create IA Project Create IA' }];
    private landingpage_IAProject: RoleLocator=['heading', { name: 'Create IA Project' }];
    private button_Next: RoleLocator=['button', { name: 'NEXT',exact:true }];
    private button_Submit: RoleLocator=['button', { name: 'SUBMIT',exact:true}];
    private button_Yes:RoleLocator=['button', { name: 'YES',exact:true}];
    private searchTaskBox : RoleLocator=['textbox', {name:'Search Tasks'}];
    private searchBtn : RoleLocator = ['button', {name:'SEARCH'}];
    private openTaskBtn : RoleLocator = ['button', {name:'OPEN TASK'}];
    private firstRowSearch ="//table[not (contains(@class,'dense'))]//tbody/tr[1]";
    private Team_Cordinator: RoleLocator = ['combobox', {name:'Team Co-Ordinator (TC)'}];
    private Local_Manager: RoleLocator = ['combobox', {name:'Local Manager (LM)'}];
    private Analyst: RoleLocator = ['combobox', {name:'Analyst'}];
    private Project_Title: RoleLocator = ['textbox', {name:'Project Title'}];
    private Project_Budget: RoleLocator = ['textbox', {name:'Estimated Project Budget'}];
    private Confirm_Project: RoleLocator = ['heading', {name:'Are you sure you want to record the project? This action cannot be undone.'}];
    private Identifier=Math.floor(Math.random()*1000000);
    //private firstTaskName = this.firstRowSearch+"td[1]/div/p";


// Click IA project button and verify the it is landed
     async clickIAProject()
    {

        await this.appianPage.waitForTimeout(10000);
        await this.appianPage.getByRole(...this.button_IAProject).hover();
        await this.appianPage.waitForTimeout(2000);
        await this.appianPage.getByRole(...this.button_IAProject).click();
        await this.appianPage.waitForTimeout(5000);
        expect(await this.appianPage.getByRole(...this.landingpage_IAProject));
        }
//
async clickNextButton()
    {

        await this.appianPage.waitForTimeout(2000);
        await this.appianPage.getByRole(...this.button_Next).hover();
        await this.appianPage.waitForTimeout(2000);
        await this.appianPage.getByRole(...this.button_Next).click();
        await this.appianPage.waitForTimeout(5000);
        
        }
//______________________________________________________________________________
async clickSubmitButton()
    {

        await this.appianPage.waitForTimeout(2000);
        await this.appianPage.getByText('SUBMIT').nth(1).hover();
        await this.appianPage.waitForTimeout(2000);
        await this.appianPage.getByText('SUBMIT').nth(1).click();
        await this.appianPage.waitForTimeout(5000);
        if (expect(await this.appianPage.getByRole(...this.Confirm_Project))){
            await this.appianPage.waitForTimeout(5000);
            await this.appianPage.getByRole(...this.Confirm_Project).click();
            await this.appianPage.waitForTimeout(5000);
            await this.appianPage.getByText('YES').click();
        }//end of if conditions
       await this.appianPage.waitForTimeout(10000);
        expect(await this.appianPage.getByRole(...this.button_IAProject));
    
    }


        /**
   * This is a private method that will return xpath that can be used for Identifier Message box's locator parameters 
   *
   */
  async Select_TCLMAnalyst(data: TestData)
      {   
        
        await this.appianPage.waitForTimeout(2000);
        expect(await this.appianPage.getByText('Select TC, LM & Analyst', { exact: true }));
        await this.appianPage.waitForTimeout(2000);
        await this.appianPage.getByRole(...this.Team_Cordinator).click();
        await this.appianPage.keyboard.insertText(data.CoOrdinator.substring(0,2));
        await this.appianPage.waitForTimeout(2000);
        await this.appianPage.getByText(data.CoOrdinator.toString(),{exact:true}).click();

        await this.appianPage.getByRole(...this.Local_Manager).click();
        await this.appianPage.keyboard.insertText(data.CoOrdinator.substring(0,2));
        await this.appianPage.waitForTimeout(2000);
        await this.appianPage.getByText(data.CoOrdinator.toString(),{exact:true}).nth(1).click();

        await this.appianPage.getByRole(...this.Analyst).click();
        await this.appianPage.keyboard.insertText(data.CoOrdinator.substring(0,2));
        await this.appianPage.waitForTimeout(2000);
        await this.appianPage.getByText(data.CoOrdinator.toString(),{exact:true}).nth(2).click();

        await this.appianPage.getByRole(...this.button_Next).click();
        await this.appianPage.waitForTimeout(5000);
        await this.appianPage.getByRole(...this.Project_Title).fill(data.Project_Title+this.Identifier);
        await this.appianPage.getByRole(...this.Project_Budget).fill(data.Project_Budget);
        await this.appianPage.getByText('Programme Flag').click();
        await this.appianPage.waitForTimeout(3000);
        await this.appianPage.pause();
        await this.clickSubmitButton();
        }
//_________________________________________________________________________________________________
    private messageBoxXpath(dataid: string)
    {
        return "//div[@data-id='SetStateDialog']//*[@data-id='"+dataid+"']";
    }
//_________________________________________________________________________________________________
 /**
   * This is method will search the task name
   *
   * @remarks
   * 
   * This is common method that can be used for searching in any of the task name from the homepage
   * @param taskName - Task name
   *
   */
  async searchTask(taskName: string){
        //let task = taskName+": 5208 - IAtest TCLM0408";
        //console.log(task);
        //await this.appianPage.pause();
        await this.appianPage.getByRole(...this.searchTaskBox).fill("5259 - TRAPEZA VII");
        await this.appianPage.getByRole(...this.searchBtn).click();
        await this.appianPage.waitForTimeout(2000);
        await expect(this.appianPage.getByLabel('Tasks', { exact: true }).locator('tbody')).toContainText(taskName);    
        console.log("Opening task");
        //await this.appianPage.pause();
        await this.appianPage.getByRole('row',{name:taskName}).getByRole(...this.openTaskBtn).click();
  }

//_________________________________________________________________________________________________
  // This common method will Select an option from a custom dropdown by clciking it, Use this for non-searchable, div-based dropdowns.


   

    async clickAndSelectDropdownOption(element: string, option: string)
    {
        
        await this.appianPage.locator(element).click();
        await expect(this.appianPage.getByRole('option', { name: option , exact: true })).toHaveCount(1);
        await this.appianPage.getByRole('option', { name: option , exact: true }).click();
    }
//_________________________________________________________________________________________________
/*

    /**
   * This is method will clear, input and search
   *
   * @remarks
   * 
   * This is common method that can be used for searching in any of the PRS page that has Search option
   * @param searchTerm - Search Term
   *
   */
    async search(searchTerm : string)
    {
        await PlaywrightUtilities.clearAndEnterTextInInputBox(this.appianPage.locator(this.searchInputBox),searchTerm);
    }
//_________________________________________________________________________________________________
   /**
   * This is method will click the first row in the list of records
   *
   * @remarks
   * 
   * This is common method that can be used for clicking first row of the any PRS page that has list of records
   *
   */ 
   async clickFirstListed()
    {
        await this.appianPage.locator(this.firstRowRecord).click();
    }
//_________________________________________________________________________________________________
   /**
   * This is method set the list of records to show the inactive records 
   *
   * @remarks
   * 
   * This is common method that can be used for any PRS page that has list of records
   *
   */  
   async setToInactiveTableList()
    {
        await this.appianPage.locator(this.tableHeaderDD).click();
        await this.appianPage.waitForTimeout(2000);
        await this.appianPage.locator(this.tableInactiveDDOption).click();
        await this.appianPage.waitForTimeout(2000);        
    }    
//_________________________________________________________________________________________________
   
/**
   * This method will validate the content of message box in PRS portal
   *
   * @remarks
   * 
   * Contents need to be stored as MessageBoxTexts
   * @param messageBoxTexts - MessageBoxTexts Interface, contatining title, description, message, confirm button's text, cancel button's text
   *
   */ 
   async validateMessageBox(messageBoxTexts: MessageBoxTexts)
    {
        await expect(this.appianPage.locator(this.messageBoxTitle)).toHaveText(messageBoxTexts.title);
        await expect(this.appianPage.locator(this.messageBoxDescription)).toHaveText(messageBoxTexts.description);
        await expect(this.appianPage.locator(this.messageBoxMessage)).toHaveText(messageBoxTexts.message);
        await expect(this.appianPage.locator(this.messageBoxOk)).toHaveText(messageBoxTexts.ok);
        await expect(this.appianPage.locator(this.messageBoxCancel)).toHaveText(messageBoxTexts.cancel);
    }
//_________________________________________________________________________________________________
    /**
   * This method will accept the Message Box
   *
   */ 
   async acceptMessageBox()
    {
        await this.appianPage.locator(this.messageBoxOk).click();
    }
//_________________________________________________________________________________________________
    /**
   * This method will cancel the Message Box
   *
   */  
   async cancelMessageBox()
    {
        await this.appianPage.locator(this.messageBoxCancel).click();
    }
//_________________________________________________________________________________________________
   
/**
   * This common method that can be used select PRS's Drop down option
   *
   * @remarks
   * 
   * PRS application Drop down are not Select tags, so this method will click the Drop down, click the option and confirm if it is selected
   * @param element - Drop down's locator (xpath or css selector)
   * @param option - Option's Text
   *
   */
   async dropDownSelectOption(element: string, option: string)
    {
        
        await this.appianPage.locator(element).click();
        await this.appianPage.locator(element).fill(option)
        await expect(this.appianPage.getByRole('option', { name: option , exact: true })).toHaveCount(1);
        await this.appianPage.getByRole('option', { name: option , exact: true }).click();
        await expect(this.appianPage.locator(element).locator("//preceding-sibling::div/span")).toHaveText(option);
    }
//_________________________________________________________________________________________________
/**
   * This common method will refresh the PRS application and check the element is visible
   *
   * @remarks
   * 
   * PRS application async nature requires it to be refreshed multiple times to get updated
   * @param element - element's locator (xpath or css selector)
   * @param option - Timeout seconds
   *
   */ 
   async refreshAndCheckIfElementIsVisible(element, seconds)
    { 
        const currentTime = new Date();
        const futureTime = new Date(currentTime.getTime() + seconds * 1000);
        while(futureTime>new Date())
        {
            await this.appianPage.waitForTimeout(2500);
            try
            {
            if(await this.appianPage.locator(element).isVisible())
            {
                return;
            }
            }
            catch(error)
            {

            }
            await this.appianCommandBar.refresh();
        }
        test.fail();

    }
//_________________________________________________________________________________________________

    /**
     * Read test data from Excel file
     * @param filePath - Full path to the Excel file
     * @param sheetName - Optional sheet name to read from
     * @returns Promise with array of objects representing Excel rows
     */
//_________________________________________________________________________________________________

}
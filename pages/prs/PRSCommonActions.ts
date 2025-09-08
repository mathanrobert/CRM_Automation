import {Page} from "playwright";
import test, {  expect } from "@playwright/test";
import {PlaywrightUtilities} from "../../utilities/PlaywrightUtilities"
import {MessageBoxTexts} from "../../constants/MessageBoxTexts"
import { PRSCommandBar } from "./PRSCommandBar";

export class PRSCommonActions
{
    constructor(prspage : Page)
    {
        this.prspage = prspage;
        this.prsCommandBar = new PRSCommandBar(this.prspage)
    }
    protected prspage : Page;
    protected prsCommandBar : PRSCommandBar;

    
    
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
    
    /**
   * This is a private method that will return xpath that can be used for Identifier Message box's locator parameters 
   *
   */
    private messageBoxXpath(dataid: string)
    {
        return "//div[@data-id='SetStateDialog']//*[@data-id='"+dataid+"']";
    }
//_________________________________________________________________________________________________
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
        await PlaywrightUtilities.clearAndEnterTextInInputBox(this.prspage.locator(this.searchInputBox),searchTerm);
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
        await this.prspage.locator(this.firstRowRecord).click();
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
        await this.prspage.locator(this.tableHeaderDD).click();
        await this.prspage.waitForTimeout(2000);
        await this.prspage.locator(this.tableInactiveDDOption).click();
        await this.prspage.waitForTimeout(2000);        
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
        await expect(this.prspage.locator(this.messageBoxTitle)).toHaveText(messageBoxTexts.title);
        await expect(this.prspage.locator(this.messageBoxDescription)).toHaveText(messageBoxTexts.description);
        await expect(this.prspage.locator(this.messageBoxMessage)).toHaveText(messageBoxTexts.message);
        await expect(this.prspage.locator(this.messageBoxOk)).toHaveText(messageBoxTexts.ok);
        await expect(this.prspage.locator(this.messageBoxCancel)).toHaveText(messageBoxTexts.cancel);
    }
//_________________________________________________________________________________________________
    /**
   * This method will accept the Message Box
   *
   */ 
   async acceptMessageBox()
    {
        await this.prspage.locator(this.messageBoxOk).click();
    }
//_________________________________________________________________________________________________
    /**
   * This method will cancel the Message Box
   *
   */  
   async cancelMessageBox()
    {
        await this.prspage.locator(this.messageBoxCancel).click();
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
        
        await this.prspage.locator(element).click();
        await this.prspage.locator(element).fill(option)
        await expect(this.prspage.getByRole('option', { name: option , exact: true })).toHaveCount(1);
        await this.prspage.getByRole('option', { name: option , exact: true }).click();
        await expect(this.prspage.locator(element).locator("//preceding-sibling::div/span")).toHaveText(option);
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
            await this.prspage.waitForTimeout(2500);
            try
            {
            if(await this.prspage.locator(element).isVisible())
            {
                return;
            }
            }
            catch(error)
            {

            }
            await this.prsCommandBar.refresh();
        }
        test.fail();

    }
//_________________________________________________________________________________________________

}
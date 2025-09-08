import {Page} from "playwright";
import * as fs from 'fs';
import { expect } from "@playwright/test";
import { OtherUtilities } from "../../utilities/OtherUtilties";
import { PlaywrightUtilities } from "../../utilities/PlaywrightUtilities";

export class ClientPortalProjectPage
{
    constructor(pageClient : Page)
    {
        this.pageClient = pageClient;
    }
    private pageClient : Page;

    private quarterlyReportSection = "//li[div[@id='quarterlyreport']]";

    private optionsDD = "//button[@data-toggle='dropdown']/span";
    private uploadOption = "//li[div[@id='quarterlyreport']]//table//li/a[text()='Upload']";
    private uploadButton = "//*[@id='prs_upload']";
    private submitUploadButton = '#UpdateButton';
    private uploadIframe = "//iframe[@title='Upload']";
    private uploadedDocumentStatus = '//td[@data-attribute="prs_reviewstatus"]';
    private ebrdResponseStatus = '//td[@data-attribute="prs_ebrdstatus"]';
    

    private trancheDD = '#trancheId';

    /**
   * This method will reupload the failed Quarterly Report in Client portal
   *
   *
   */
    async reuploadQuarterlyReport()
    {
        await this.pageClient.locator(this.quarterlyReportSection).locator(this.optionsDD).click();
        await this.pageClient.locator(this.uploadOption).click();

        const fileChooserPromise = this.pageClient.waitForEvent('filechooser');
        const iframeLocator = this.pageClient.frameLocator(this.uploadIframe);
        await iframeLocator.locator(this.uploadButton).click();    
        const fileChooser = await fileChooserPromise;        
        const canonicalPath = fs.realpathSync('./upload-files/test.xlsx');
        await fileChooser.setFiles(canonicalPath);
        await iframeLocator.locator(this.submitUploadButton).click();
        await expect(this.pageClient.locator(this.quarterlyReportSection).locator(this.uploadedDocumentStatus)).toHaveText('File Validation in Progress',{ timeout: 60_000 });
       
    }
//_________________________________________________________________________________________________

/**
   * This method will upload 1st Inclusion Report for Tranche 
   * @param tranche - Tranche Name
   *
   */
    async upload1stReportForTranche(tranche: string)
    {
        await this.uploadReport(tranche,"First report");
    }
//_________________________________________________________________________________________________

/**
   * This method will upload Report for Tranche 
   * @param tranche - Tranche Name to be selected in drop down
   * @param report - Report to be uploaded
   *
   */
    async uploadReport(tranche: string, report: string)
    {
        
        await this.pageClient.locator(this.trancheDD).selectOption(tranche);
        await this.pageClient.getByRole('button', { name: 'Refresh' }).click();
        await OtherUtilities.executePromiseFunctionTillTrue(
            ()=>this.clickUploadLinkAndConfirm(report),
            ()=>this.pageClient.getByRole('button', { name: 'Refresh' }).click()
            );
        await this.uploadFile();
        await this.refreshAndCheckReportStatus(report,'File Validation in Progress')
    }
//_________________________________________________________________________________________________

/**
   * This method will refresh the page till uploaded Report changes to expected upload status  
   * @param report - Report Name
   * @param expectedStatus - Status awaited
   *
   */
    async refreshAndCheckReportStatus(report: string, expectedStatus:string)
    {
        await OtherUtilities.executePromiseFunctionTillTrue(
            ()=>this.checkIfReportStatusMatch(report,expectedStatus),
            ()=>this.pageClient.getByRole('button', { name: 'Refresh' }).click(),
            3*60*1000
            );
    }
//_________________________________________________________________________________________________

/**
   * This method will refresh the page till uploaded Report changes to expected response status  
   * @param report - Report Name
   * @param expectedStatus - Status awaited
   *
   */
        async refreshAndCheckEBRDResponseStatus(report: string, expectedStatus:string)
        {
            await OtherUtilities.executePromiseFunctionTillTrue(
                ()=>this.checkIfEBRDResponseStatusMatch(report,expectedStatus),
                ()=>this.pageClient.getByRole('button', { name: 'Refresh' }).click(),
                3*60*1000
                );
        }
//_________________________________________________________________________________________________ 

/**
   * This method will check if uploaded Report changed to expected response status  
   * @param report - Report Name
   * @param expectedStatus - Status awaited
   *
   */
   
    async validateEBRDResponseStatus(report: string, expectedStatus: string)    
    {
        await expect(this.pageClient.getByRole('listitem').filter({ hasText: report }).locator(this.ebrdResponseStatus)).toHaveText(expectedStatus);
    }
//_________________________________________________________________________________________________ 

/**
   * This method will click upload link for a report and confirm if it is a success
   * @param report - Report Name
   * @returns - true if the click happened without any exception, else false
   *
   */
    async clickUploadLinkAndConfirm(report: string)
    {
        try
        {
            await this.pageClient.getByRole('listitem').filter({ hasText: report }).getByRole('link').hover();
            await this.pageClient.getByRole('listitem').filter({ hasText: report }).getByRole('link').click();
            return true;
        }
        catch(e)
        {
            return false;
        }
    }
//_________________________________________________________________________________________________

/**
   * This method will upload the Inclusion Report
   * @remarks
   * Hardcoded to upload the file upload-files/test_data-positiveFlow.xlsx
   *
   */
    async uploadFile()
    {
        const fileChooserPromise = this.pageClient.waitForEvent('filechooser');
        await this.pageClient.locator('iframe').contentFrame().getByRole('button', { name: 'Choose File for Upload' }).click();
        const fileChooser = await fileChooserPromise;        
        const canonicalPath = fs.realpathSync('./upload-files/test_data-positiveFlow.xlsx');
        await fileChooser.setFiles(canonicalPath);
        await this.pageClient.locator('iframe').contentFrame().getByRole('button', { name: 'Submit' }).click();
    }

//_________________________________________________________________________________________________

/**
   * This method will check if uploaded Report changed to expectedS upload status  
   * @param report - Report Name
   * @param expectedStatus - Status awaited
   *
   */
    async validateReportStatus(report: string, expectedStatus: string)    
    {
        var str = await this.pageClient.getByRole('listitem').filter({ hasText: report }).locator(this.uploadedDocumentStatus).allTextContents();
        console.log(str);
        await expect(this.pageClient.getByRole('listitem').filter({ hasText: report }).locator(this.uploadedDocumentStatus)).toHaveText(expectedStatus);
    }
    
//_________________________________________________________________________________________________

/**
   * This method will check if the report upload status is expected
   * @param report - Report Name
   * @param expectedStatus - Expected Status
   * @returns - true if the report has Expected Status, else false
   * @remarks
   * It will fail if the status is neither has expected status or 'File Validation in Progress'
   */
 async checkIfReportStatusMatch(report: string, expectedStatus: string)    
 {
     try
     {
     await this.validateReportStatus(report,expectedStatus);
     return true;
    }
    catch(e)
    {   
    await this.validateReportStatus(report,'File Validation in Progress')
     return false;
    }
}
//_________________________________________________________________________________________________

/**
   * This method will check if the report response status is expected
   * @param report - Report Name
   * @param expectedStatus - Expected Status
   * @returns - true if the report has Expected Status, else false
   */
 async checkIfEBRDResponseStatusMatch(report: string, expectedStatus: string)    
 {
     try
     {
     await this.validateEBRDResponseStatus(report,expectedStatus);
     return true;
    }
    catch(e)
    {   
     return false;
    }
}
//_________________________________________________________________________________________________

}
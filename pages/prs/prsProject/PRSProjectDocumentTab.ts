import {Page} from "playwright";
import * as fs from 'fs';
import { PRSCommonActions } from "../PRSCommonActions";

export class PRSProjectDocumentTab extends PRSCommonActions
{
    constructor(prspage : Page)
    {
        super(prspage);
    }
    private trancheA_Certificate = "(//span[text()='Tranche A']/../..)[.//span[text()='Certificate of Incumbency']]/div[last()]";
    private documentDeleteButton = "//*[@id='file-control-remove-button']";
    private documentUploadButton = '//*[@data-id="prs_upload.fieldControl-file-control-input"]';
    private documentDeleteConfirmationOkButton = '//*[@data-id="confirmButton"]'
/**
   * This method was will select document
   *
   * @param tranche - Tranche A/ Tranche B
   * @param document - Document to be uploaded for the Tranche
   */
  async selectDocument(tranche: string, document: string)
 {
    var trancheDoc = "(//span[text()='"+tranche+"']/../..)[.//span[text()='"+document+"']]/div[last()]";
     await this.prspage.locator(trancheDoc).hover();
     await this.prspage.waitForTimeout(2000);
     await this.prspage.locator(trancheDoc+"//button").click();
 }

//_________________________________________________________________________________________________      
/**
   * This method was will select Certificate of Incumbency document of Tranche A
   *
   * @remarks
   * 
   * This was created during PRS Proof Of Concept, will need to be reworked later
   *
   */
    async selecttrancheA_Certificate()
    {
        await this.prspage.locator(this.trancheA_Certificate).click();
        await this.prspage.locator(this.trancheA_Certificate).locator("//button").click();
    }

//_________________________________________________________________________________________________    
/**
   * This method was will upload the test.txt file for document 
   *
   * @remarks
   * 
   * This was created during PRS Proof Of Concept, will need to be reworked later 
   *
   */
    async uploadDocument()
    {
        const fileChooserPromise = this.prspage.waitForEvent('filechooser');
        await this.prspage.waitForTimeout(3000);
        await this.prspage.locator(this.documentUploadButton).click();        
        const fileChooser = await fileChooserPromise;        
        const canonicalPath = fs.realpathSync('./upload-files/test.txt');
        await fileChooser.setFiles(canonicalPath);
    }
//_________________________________________________________________________________________________
}
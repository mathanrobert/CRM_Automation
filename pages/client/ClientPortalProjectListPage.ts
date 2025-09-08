import {Page} from "playwright";

export class ClientPortalProjectListPage
{
    constructor(pageClient : Page)
    {
        this.pageClient = pageClient;
    }
    private pageClient : Page;
    private projectLinkXpath = "//td[@data-attribute='prs_name']/a";
    /**
   * This method will select the project in project list of Client portal home page
   * Works only if the project is listed in page 1
   *@param pName - Project Name
   *
   */
    async selectProject(pName : string)
    {
        await this.pageClient.reload();
        await this.pageClient.locator(this.projectLinkXpath+"[text()='"+pName+"']").click();
    }
//_________________________________________________________________________________________________
 
}
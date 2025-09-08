import { InputTextGenerators } from '../utilities/InputTextGenerators';
import { OtherUtilities } from '../utilities/OtherUtilties';
import { Given, When, Then } from './fixtures';

Given("External User logs in using test login", async function({prsLoginPage, prsHomePage, clientPortalLoginPage})
{
    await clientPortalLoginPage.loginClient(process.env.Clientuname,process.env.Clientpwd,"ExternalClient")
});
//_________________________________________________________________________________________________
    
When("External User selects Project  - shortcut", async function ({clientPortalProjectListPage})
{
    await clientPortalProjectListPage.selectProject('AutomationProject19875a4e609');
});
//_________________________________________________________________________________________________
    
When("External User selects created Project", async function ({clientPortalProjectListPage, TestData})
{
    await clientPortalProjectListPage.selectProject(TestData.ProjectName);
});
//_________________________________________________________________________________________________
Then("External User selects uploads 1st Inclusion Report for {string}", async function ({clientPortalProjectPage},tranche: string)
{
    await clientPortalProjectPage.upload1stReportForTranche(tranche);
});
//_________________________________________________________________________________________________
Then("External portal updates the status of 1st Inclusion Report to {string} and {string}", async function ({clientPortalProjectPage},fileStatus: string,ebrdResponseStatus: string)
{
    var statusText: string;
    switch(fileStatus)
    {
        case "Awaiting Compliance":
            statusText="Awaiting upload of Written Representation of Compliance"
            break;

        default:
            statusText = fileStatus;
    }
    await clientPortalProjectPage.refreshAndCheckReportStatus("First report", statusText);
    await clientPortalProjectPage.refreshAndCheckEBRDResponseStatus("First report", ebrdResponseStatus)
});
//_________________________________________________________________________________________________
Then("External User selects uploads Quarterly Report", async function ({clientPortalProjectPage})
{
    await clientPortalProjectPage.reuploadQuarterlyReport();
});
//_________________________________________________________________________________________________
When("1st Inclusion report date updated", async function ({TestData})
{
    await OtherUtilities.overwriteExcelDates('./upload-files/test_data-positiveFlow.xlsx',"First Sub-Loan Inclusion Report",InputTextGenerators.addDaysToDate(-10),InputTextGenerators.addDaysToDate(-10))
});


//_________________________________________________________________________________________________
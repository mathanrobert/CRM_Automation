import { Given, When, Then } from './fixtures';


Then("PRS User {string} the {string}'s {string} report", async function({prsNavigationTab, prsProjectReportsTab,TestData}, action, tranche, report )
{
    await prsNavigationTab.navigateProjectSubTabReports();
    await prsProjectReportsTab.expandTrancheAReports();
    await prsProjectReportsTab.approve1stInclusionReport();

})
//_________________________________________________________________________________________________
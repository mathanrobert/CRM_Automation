import { Given, When, Then } from './fixtures';
import { PRSStageStepDef } from './subStepDefinitions/PRSStageStepDef';

When("PRS User creates new stage with {string} date range", async function({prsCommandBar, prsStagePage, TestData}, range: string)
{

    await new PRSStageStepDef().createNewStage(prsCommandBar, prsStagePage, TestData,range);
    });
//_________________________________________________________________________________________________
Then("PRS has the last created Stage listed in Active Stages table", async function({prsCommandBar, prsStagePage, TestData})
{
        await prsStagePage.search(TestData.StageName);
        await prsStagePage.validateFirstRowValues(TestData.StageName,TestData.StageStatus,TestData.StageStDt,TestData.StageEnDt);
    });
//_________________________________________________________________________________________________
Then("PRS has the last created Stage listed in Inactive Stages table", async function({prsCommandBar, prsStagePage, TestData})
{
        await prsStagePage.setToInactiveTableList();
        await prsStagePage.search(TestData.StageName);
        await prsStagePage.validateFirstRowValues(TestData.StageName,TestData.StageStatus,TestData.StageStDt,TestData.StageEnDt);
    });
//_________________________________________________________________________________________________

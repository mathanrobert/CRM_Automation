import { PRSCommandBar } from "../../pages/prs/PRSCommandBar";
import { PRSStagePage } from "../../pages/prs/PRSStagePage";
import { InputTextGenerators } from "../../utilities/InputTextGenerators";
import { TestData } from '../../utilities/TestData';

export class PRSStageStepDef
{
    
/**
   * This method is to be used in step definition for creating a new stage 
   *
   * @remarks
   * Created as sub step defintions, so that it could be reused in multiple steps defintions
   * 
   *
   */
    async createNewStage(prsCommandBar: PRSCommandBar, prsStagePage: PRSStagePage, TestData: TestData, range: string)
    {
        
    await prsCommandBar.new();
    TestData.StageName = "Stage"+InputTextGenerators.timeStamp();    
    let stDate: string, endDate: string;
    switch(range.toLocaleLowerCase())
    {
        case "no":
            TestData.StageStDt="";
            TestData.StageEnDt="";
            await prsStagePage.createStage(TestData.StageName);
            TestData.StageStatus = 'Active';
            break;
        case "past":
            TestData.StageStDt=InputTextGenerators.addDaysToDate(-15);
            TestData.StageEnDt=InputTextGenerators.addDaysToDate(-10);
            await prsStagePage.createStageWithDates(TestData.StageName,TestData.StageStDt,TestData.StageEnDt);
            TestData.StageStatus = 'Inactive';
            break;
        case "future":
            TestData.StageStDt=InputTextGenerators.addDaysToDate(5);
            TestData.StageEnDt=InputTextGenerators.addDaysToDate(10);
            await prsStagePage.createStageWithDates(TestData.StageName,TestData.StageStDt,TestData.StageEnDt);
            TestData.StageStatus = 'Inactive';
            break;
        case "current":
            TestData.StageStDt=InputTextGenerators.addDaysToDate(-15);
            TestData.StageEnDt=InputTextGenerators.addDaysToDate(5);
            await prsStagePage.createStageWithDates(TestData.StageName,TestData.StageStDt,TestData.StageEnDt);
            TestData.StageStatus = 'Active';
            break;

    }
    await prsCommandBar.saveAndClose();    

    }
//_________________________________________________________________________________________________
}
import { InputTextGenerators } from "./InputTextGenerators";
import { TrancheDetails } from "./TrancheDetails";


export class TestData
{
    //Stage data
    StageName?: string;
    StageStDt?: string;
    StageEnDt?: string;
    StageStatus?: string;
    //PFI Account data
    PFIName?: string;
    PFIStatus?: string;
    //PFI User data
    UserFirstName?: string;
    UserLastName?: string;
    UserRole?: string;
    UserEmail?: string;
    //PFI Project
    ProjectName?: string;
    ProjectPFI?: string;
    ProjectStage?: string;    
    MandateLetterDate?: string;   
    RiskSharingAgreementSigningDate?: string;  
    OpsID?: string;
    OpsName?: string;
    OpsRole?: string;
    TrancheA?: TrancheDetails;
    TrancheB?: TrancheDetails;
    //Admin
    InclusionReportGracePeriod: string;
    QuarterlyReportGracePeriod: string;

    constructor()
    {
        this.StageName= "Stage"+InputTextGenerators.timeStamp(); 
        this.StageStDt = InputTextGenerators.addDaysToDate(-1);
        this.StageEnDt = InputTextGenerators.addDaysToDate(1);
        this.StageStatus= "Active";  
        this.PFIName= "PFI"+InputTextGenerators.timeStamp();
        this.PFIStatus= "Active";        
        this.UserFirstName= "AutomationTestUser";
        this.UserLastName= "LN"+InputTextGenerators.timeStamp();
        this.UserRole= "PFI User";
        this.UserEmail= this.UserFirstName+"_"+this.UserLastName+"@test.com";
        this.ProjectName = "AutomationProject"+InputTextGenerators.timeStamp(); 
        this.ProjectPFI = process.env.PFIName;
        this.ProjectStage = process.env.PFISTAGE;    
        this.MandateLetterDate = InputTextGenerators.addDaysToDate(0);
        this.RiskSharingAgreementSigningDate = InputTextGenerators.addDaysToDate(0);
        this.OpsID = process.env.OpsID;
        this.OpsName = process.env.OpsName;
        this.OpsRole = process.env.OpsRole;
        this.TrancheA = new TrancheDetails("Tranche A");
        this.TrancheB = new TrancheDetails("Tranche B");
        this.InclusionReportGracePeriod = 0+"";
        this.QuarterlyReportGracePeriod = 90+"";

    }

}
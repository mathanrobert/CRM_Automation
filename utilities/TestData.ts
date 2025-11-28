import { InputTextGenerators } from "./InputTextGenerators";
import { TrancheDetails } from "./TrancheDetails";


export class TestData
{
    //IA Project
    testId?: string;
    enterpriseName?: string;
    industry?: string;
    Funding_Agreement_Name?: string;
    FA_Contract_Date?: string;
    CoOrdinator?: String;
    Project_Title?: string;
    Project_Budget?: string;

    
    //Pipeline Conception task
    PlannedStartYear?: string;
    PlannedStartMonth?: string;
    PlannedStartDate?: string;
    PlannedEndDate?: string;
    ProjectProspective?: string;

    constructor()
    {
        this.PlannedStartYear = InputTextGenerators.getCurrentYear()+"";
        this.PlannedStartMonth = InputTextGenerators.getCurrentMonth()+"";
        this.PlannedStartDate = InputTextGenerators.getCurrentDate()+"";
        this.PlannedEndDate = InputTextGenerators.addDaysToDate(365);
        this.ProjectProspective = "Testing";
        this.enterpriseName = "test-app-2858-1";
        this.industry = "Wireless Telecommunication";
        this.Funding_Agreement_Name='14417 - ASB Programme in Kazakhstan SSF 2020'
        this.FA_Contract_Date='01/12/2020';
        this.CoOrdinator='ASB TC/LM';
        this.Project_Title='IA_Automation_';
        this.Project_Budget='10';
        }

    /**
     * Generate a random integer between min and max (inclusive)
     * @example
     * // Returns a random number between 1 and 10
     * const num = TestData.getRandomNumber(1, 10);
     */
    public static getRandomNumber(min: number, max: number): number {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    /**
     * Generate a random project ID with specified length
     * @example
     * // Returns something like "IA_2358"
     * const id = TestData.getRandomProjectId();
     */
    public static getRandomProjectId(prefix: string = "IA_"): string {
        const randomNum = Math.floor(Math.random() * 10000);
        return `${prefix}${randomNum.toString().padStart(4, '0')}`;
    }

    /**
     * Generate a random budget amount between min and max
     * @example
     * // Returns a random budget between 1000 and 5000
     * const budget = TestData.getRandomBudget(1000, 5000);
     */
    public static getRandomBudget(min: number = 1000, max: number = 10000): string {
        const randomAmount = Math.floor(Math.random() * (max - min + 1)) + min;
        return randomAmount.toString();
    }
}
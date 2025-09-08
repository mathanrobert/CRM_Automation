import { expect } from "@playwright/test";
import {Page} from "playwright";
import { TrancheErrorMessageTexts, TrancheLabelTexts } from "../../../constants/labelText";
import { RoleLocator } from "../../../utilities/CustomTypes";
import { OtherUtilities } from "../../../utilities/OtherUtilties";
import { PlaywrightUtilities } from "../../../utilities/PlaywrightUtilities";
import { TestData } from "../../../utilities/TestData";
import { TrancheDetails } from "../../../utilities/TrancheDetails";
import { PRSCommonActions } from "../PRSCommonActions";

export class PRSProjectTrancheTab extends PRSCommonActions
{
    constructor(prspage : Page)
    {
        super(prspage);
    }
    private TrancheHeader = '(//h1)[1]';
    private TrancheNameInputBox = "//label[text()=\"" + TrancheLabelTexts.TrancheName + "\"]/../..//input";
    private FacilityLimitEURInputBox = "//label[text()=\"" + TrancheLabelTexts.FacilityLimitEUR + "\"]/../..//input";
    private FacilityTerminationDateInputBox = "//label[text()=\"" + TrancheLabelTexts.FacilityTerminationDate + "\"]/../..//input";
    private FacilityTerminationDateForInvestmentLoansEaPSMECIInputBox = "//label[text()=\"" + TrancheLabelTexts.FacilityTerminationDateForInvestmentLoansEaPSMECI + "\"]/../..//input";
    private EBRDMaximumContractualRiskParticipationInputBox = "//label[text()=\"" + TrancheLabelTexts.EBRDMaximumContractualRiskParticipation + "\"]/../..//input";
    private PortfolioCapPercentInputBox = "//label[text()=\"" + TrancheLabelTexts.PortfolioCapPercent + "\"]/../..//input";
    private EBRDMaximumRiskParticipationInputBox = "//label[text()=\"" + TrancheLabelTexts.EBRDMaximumRiskParticipation + "\"]/../..//input";
    private EBRDsSharePercentInputBox = "//label[text()=\"" + TrancheLabelTexts.EBRDsSharePercent + "\"]/../..//input";
    private RiskSharingFeePerAnnualPercentInputBox = "//label[text()=\"" + TrancheLabelTexts.RiskSharingFeePerAnnualPercent + "\"]/../..//input";
    private RevolvingCreditLinesInputBox = "//label[text()=\"" + TrancheLabelTexts.RevolvingCreditLines + "\"]/../..//button";
    private FrontEndFeePercentInputBox = "//label[text()=\"" + TrancheLabelTexts.FrontEndFeePercent + "\"]/../..//input";
    private BasisForAccrualOfRiskSharingFeeOnRevolvingCreditLinesInputBox = "//label[text()=\"" + TrancheLabelTexts.BasisForAccrualOfRiskSharingFeeOnRevolvingCreditLines + "\"]/../..//button";
    private InitialSubLoanLeasesAmountInputBox = "//label[text()=\"" + TrancheLabelTexts.InitialSubLoanLeasesAmount + "\"]/../..//input";
    private MaxShareSubLoanLeasesOriginatedAfterMandateLetterDatePercentInputBox = "//label[text()=\"" + TrancheLabelTexts.MaxShareSubLoanLeasesOriginatedAfterMandateLetterDatePercent + "\"]/../..//input";
    private MaxEaPSMECShareInTheFacilityAmountPercentInputBox = "//label[text()=\"" + TrancheLabelTexts.MaxEaPSMECShareInTheFacilityAmountPercent + "\"]/../..//input";
    private MaxShareOfNonLoanExposuresInTheInitialSubLoanLeaseAmountPercentInputBox = "//label[text()=\"" + TrancheLabelTexts.MaxShareOfNonLoanExposuresInTheInitialSubLoanLeaseAmountPercent + "\"]/../..//input";
    private MaxSubLoanLeaseAmountEURInputBox = "//label[text()=\"" + TrancheLabelTexts.MaxSubLoanLeaseAmountEUR + "\"]/../..//input";
    private InclusionPeriodStartDateInputBox = "//label[text()=\"" + TrancheLabelTexts.InclusionPeriodStartDate + "\"]/../..//input";
    private InclusionPeriodEndDateInputBox = "//label[text()=\"" + TrancheLabelTexts.InclusionPeriodEndDate + "\"]/../..//input";
    private EffectivenessDateInputBox = "//label[text()=\"" + TrancheLabelTexts.EffectivenessDate + "\"]/../..//input";
    private CommitmentDateInputBox = "//label[text()=\"" + TrancheLabelTexts.CommitmentDate + "\"]/../..//input";
    private PreFinalPaymentRequestSubmissionDateInputBox = "//label[text()=\"" + TrancheLabelTexts.PreFinalPaymentRequestSubmissionDate + "\"]/../..//input";
    private FinalPaymentRequestSubmissionDateInputBox = "//label[text()=\"" + TrancheLabelTexts.FinalPaymentRequestSubmissionDate + "\"]/../..//input";
    private SubLoanLeaseRecoveryTerminationDateAgreementTerminationDateInputBox = "//label[text()=\"" + TrancheLabelTexts.SubLoanLeaseRecoveryTerminationDateAgreementTerminationDate + "\"]/../..//input";
    private MaxSubLoanLeaseAmountPercentOfTheInitialSubLoanLeaseAmountPercentInputBox = "//label[text()=\"" + TrancheLabelTexts.MaxSubLoanLeaseAmountPercentOfTheInitialSubLoanLeaseAmountPercent + "\"]/../..//input";
    private MaxTenorOfEBRDGuaranteeForNonLongTermFinancingYearsSinceEndOfInclusionPeriodInputBox = "//label[text()=\"" + TrancheLabelTexts.MaxTenorOfEBRDGuaranteeForNonLongTermFinancingYearsSinceEndOfInclusionPeriod + "\"]/../..//input";
    private MaxTenorOfEBRDGuaranteeForTheLongTermFinancingYearsSinceEndOfInclusionPeriodInputBox = "//label[text()=\"" + TrancheLabelTexts.MaxTenorOfEBRDGuaranteeForTheLongTermFinancingYearsSinceEndOfInclusionPeriod + "\"]/../..//input";
    // private TrancheSetUpStatusInputBox = "//label[text()=\"" + TrancheLabelTexts.TrancheSetUpStatus + "\"]/../..//i/following-sibling::span";
    private NumberOfReportsExpectedInInclusionPeriodInputBox = "//label[text()=\"" + TrancheLabelTexts.NumberOfReportsExpectedInInclusionPeriod + "\"]/../..//button";
    private FirstReportStartDateInputBox = "//label[text()=\"" + TrancheLabelTexts.FirstReportStartDate + "\"]/../..//input";
    private FirstReportEndDateInputBox = "//label[text()=\"" + TrancheLabelTexts.FirstReportEndDate + "\"]/../..//input";
    private SecondReportStartDateInputBox = "//label[text()=\"" + TrancheLabelTexts.SecondReportStartDate + "\"]/../..//input";
    private SecondReportEndDateInputBox = "//label[text()=\"" + TrancheLabelTexts.SecondReportEndDate + "\"]/../..//input";
    private MaxShareLongTermInvestmentFinancingInTheFacilityAmountPercentInputBox = "//label[text()=\"" + TrancheLabelTexts.MaxShareLongTermInvestmentFinancingInTheFacilityAmountPercent + "\"]/../..//input";
    private MinFoodSecurityShareInTheFacilityLimitPercentInputBox = "//label[text()=\"" + TrancheLabelTexts.MinFoodSecurityShareInTheFacilityLimitPercent + "\"]/../..//input";
    private MaxShareNewSubBorrowersInFacilityLimitPercentInputBox = "//label[text()=\"" + TrancheLabelTexts.MaxShareNewSubBorrowersInFacilityLimitPercent + "\"]/../..//input";
    private AverageSizeOfTheSubLoanLeaseAgreementPercentOfTheFacilityLimitPercentInputBox = "//label[text()=\"" + TrancheLabelTexts.AverageSizeOfTheSubLoanLeaseAgreementPercentOfTheFacilityLimitPercent + "\"]/../..//input";
    private OkButton: RoleLocator = ['button', { name: 'Ok' }];
    private ErrorMessageText = "//div[@id='message-ProjectDocuments' or @id='message-TrancheDocuments']//span";//Playwright returned locator

/**
   * This method will enter input box in Tranche Page
   *
   * @remarks
   * 
   * Tranche screen has auto save and refresh for some of the input box, that will auto trigger when user clicks and focuses somewhere else
   * This method will input the input box and click header and await few seconds
   * @param locator - locator (xpath or css selector)
   * @param input - string to type
   * @param time - await time
   *
   */
    async typeInputBox(locator: string, input: string, time?: number)
    {
        await this.prspage.locator(this.TrancheHeader).click();
        await this.prspage.locator(locator).clear();
        await this.prspage.locator(locator).fill(input);
        await this.prspage.locator(this.TrancheHeader).click();
        await this.prspage.waitForTimeout(time || 1000);
    }
//_________________________________________________________________________________________________
/**
   * This method will select an option of Drop down in Tranche Page
   *
   * @remarks
   * 
   * Tranche screen has auto save and refresh for some of the input box, that will auto trigger when user clicks and focuses somewhere else
   * This method will select the option and click header and await few seconds
   * @param locator - locator (xpath or css selector)
   * @param option - option to select
   * @param time - await time
   *
   */
    async selectDD(locator: string, option: string, time?: number)
    {
        await this.prspage.locator(this.TrancheHeader).click();
        await this.prspage.locator(locator).nth(0).click();
        await this.prspage.getByRole('option', { name: option }).click();
        await this.prspage.waitForTimeout(time || 1000);
    }
//_________________________________________________________________________________________________
/**
   * This method will input Tranche details Page
   *
   * @remarks
   * 
   * Currently it has been coded such that Inclusion Period End Date is entered twice, due to known issue in Number of Reports DD
   * It will check if the Mandate Document error alone displayed after final input
   * @param tranche - Tranche Details
   *
   */
    async fillTrancheScreen(tranche: TrancheDetails)
    {
        await this.prspage.waitForTimeout(5000);
        await this.typeInputBox(this.FacilityLimitEURInputBox, "gdxsahsh");//invalid value will disable the auto save
        
        await this.typeInputBox(this.FacilityTerminationDateInputBox, tranche.FacilityTerminationDate);
        await this.typeInputBox(this.FacilityTerminationDateForInvestmentLoansEaPSMECIInputBox, tranche.FacilityTerminationDateForInvestmentLoansEaPSMECI);
        await this.typeInputBox(this.EBRDMaximumContractualRiskParticipationInputBox, tranche.EBRDMaximumContractualRiskParticipation);
        await this.typeInputBox(this.PortfolioCapPercentInputBox, tranche.PortfolioCapPercent);
        await this.typeInputBox(this.EBRDMaximumRiskParticipationInputBox, tranche.EBRDMaximumRiskParticipation);
        await this.typeInputBox(this.EBRDsSharePercentInputBox, tranche.EBRDsSharePercent);
        await this.typeInputBox(this.RiskSharingFeePerAnnualPercentInputBox, tranche.RiskSharingFeePerAnnualPercent);
        await this.selectDD(this.RevolvingCreditLinesInputBox, tranche.RevolvingCreditLines);
        await this.typeInputBox(this.FrontEndFeePercentInputBox, tranche.FrontEndFeePercent);
        await this.selectDD(this.BasisForAccrualOfRiskSharingFeeOnRevolvingCreditLinesInputBox, tranche.BasisForAccrualOfRiskSharingFeeOnRevolvingCreditLines);
        await this.typeInputBox(this.InitialSubLoanLeasesAmountInputBox, tranche.InitialSubLoanLeasesAmount);
        if(tranche.TrancheName==="Tranche A")
        {
        await this.typeInputBox(this.MaxShareSubLoanLeasesOriginatedAfterMandateLetterDatePercentInputBox, tranche.MaxShareSubLoanLeasesOriginatedAfterMandateLetterDatePercent);        
        await this.typeInputBox(this.EffectivenessDateInputBox, tranche.EffectivenessDate);
        }
        else
        {
            await this.typeInputBox(this.CommitmentDateInputBox, tranche.EffectivenessDate);
        }
        await this.typeInputBox(this.MaxEaPSMECShareInTheFacilityAmountPercentInputBox, tranche.MaxEaPSMECShareInTheFacilityAmountPercent);
        await this.typeInputBox(this.MaxShareOfNonLoanExposuresInTheInitialSubLoanLeaseAmountPercentInputBox, tranche.MaxShareOfNonLoanExposuresInTheInitialSubLoanLeaseAmountPercent);
        await this.typeInputBox(this.MaxSubLoanLeaseAmountEURInputBox, tranche.MaxSubLoanLeaseAmountEUR);
        await this.typeInputBox(this.InclusionPeriodStartDateInputBox, tranche.InclusionPeriodStartDate);
        await this.typeInputBox(this.InclusionPeriodEndDateInputBox, tranche.InclusionPeriodEndDate);

        await this.typeInputBox(this.PreFinalPaymentRequestSubmissionDateInputBox, tranche.PreFinalPaymentRequestSubmissionDate);
        await this.typeInputBox(this.FinalPaymentRequestSubmissionDateInputBox, tranche.FinalPaymentRequestSubmissionDate);
        await this.typeInputBox(this.SubLoanLeaseRecoveryTerminationDateAgreementTerminationDateInputBox, tranche.SubLoanLeaseRecoveryTerminationDateAgreementTerminationDate);
        await this.typeInputBox(this.MaxSubLoanLeaseAmountPercentOfTheInitialSubLoanLeaseAmountPercentInputBox, tranche.MaxSubLoanLeaseAmountPercentOfTheInitialSubLoanLeaseAmountPercent);
        await this.typeInputBox(this.MaxTenorOfEBRDGuaranteeForNonLongTermFinancingYearsSinceEndOfInclusionPeriodInputBox, tranche.MaxTenorOfEBRDGuaranteeForNonLongTermFinancingYearsSinceEndOfInclusionPeriod);
        await this.typeInputBox(this.MaxTenorOfEBRDGuaranteeForTheLongTermFinancingYearsSinceEndOfInclusionPeriodInputBox, tranche.MaxTenorOfEBRDGuaranteeForTheLongTermFinancingYearsSinceEndOfInclusionPeriod);
        await this.selectDD(this.NumberOfReportsExpectedInInclusionPeriodInputBox, tranche.NumberOfReportsExpectedInInclusionPeriod);
        await this.typeInputBox(this.FirstReportStartDateInputBox, tranche.FirstReportStartDate);
        await this.typeInputBox(this.FirstReportEndDateInputBox, tranche.FirstReportEndDate);
        // await this.typeInputBox(this.SecondReportStartDateInputBox, tranche.SecondReportStartDate);
        // await this.typeInputBox(this.SecondReportEndDateInputBox, tranche.SecondReportEndDate);
        await this.typeInputBox(this.MaxShareLongTermInvestmentFinancingInTheFacilityAmountPercentInputBox, tranche.MaxShareLongTermInvestmentFinancingInTheFacilityAmountPercent);
        await this.typeInputBox(this.MinFoodSecurityShareInTheFacilityLimitPercentInputBox, tranche.MinFoodSecurityShareInTheFacilityLimitPercent);
        await this.typeInputBox(this.MaxShareNewSubBorrowersInFacilityLimitPercentInputBox, tranche.MaxShareNewSubBorrowersInFacilityLimitPercent);
        await this.typeInputBox(this.AverageSizeOfTheSubLoanLeaseAgreementPercentOfTheFacilityLimitPercentInputBox, tranche.AverageSizeOfTheSubLoanLeaseAgreementPercentOfTheFacilityLimitPercent);
        
        // await this.typeInputBox(this.InclusionPeriodEndDateInputBox, tranche.InclusionPeriodEndDate_Renter, 2000);//
        
        await this.prspage.locator(this.FacilityLimitEURInputBox).clear();
        await this.prspage.locator(this.FacilityLimitEURInputBox).fill(tranche.FacilityLimitEUR);
        await this.prspage.waitForTimeout(3000);
        await this.prspage.locator(this.EBRDMaximumRiskParticipationInputBox).click();
        if(tranche.TrancheName==="Tranche A")
        {
            await expect(this.prspage.locator(this.ErrorMessageText)).toHaveText(TrancheErrorMessageTexts.TrancheADocumentError,{timeout: 15000});
        }
        else
        {
            await expect(this.prspage.locator(this.ErrorMessageText)).toHaveText(TrancheErrorMessageTexts.TrancheBDocumentError,{timeout: 15000});
        }
        
        // await this.prspage.waitForTimeout(15000);
    }
//_________________________________________________________________________________________________
 /**
   * This method will validate the input box in Tranche Page
   *
   *
   * @param locator - locator (xpath or css selector)
   * @param input - string to type
   *
   */   
    async validateInputBoxValue(locator: string, input: string)
    {
        await expect (this.prspage.locator(locator)).toHaveValue(input);
    }
//_________________________________________________________________________________________________
 /**
   * This method will validated the selected option of Drop down in Tranche Page
   *
   * @param locator - locator (xpath or css selector)
   * @param option - option to select
   *
   */
    async validateDDValue(locator: string, option: string)
    {
        await expect (this.prspage.locator(locator)).toHaveValue(option);
    }
//_________________________________________________________________________________________________
/**
   * This method will validate Tranche details Page
   *
   * @remarks
   * 
   * Currently it will validate only FacilityLimitEURInputBox and FacilityTerminationDateInputBox
   * @param tranche - Tranche Details
   *
   */
    async checkTrancheScreenValue(tranche: TrancheDetails)
    {

        await this.validateInputBoxValue(this.FacilityLimitEURInputBox, tranche.FacilityLimitEUR);
        await this.validateInputBoxValue(this.FacilityTerminationDateInputBox, tranche.FacilityTerminationDate);
    }
//_________________________________________________________________________________________________
/**
   * This method will validate Tranche status
   *
   * @param status - Tranche status
   *
   */
 async checkTrancheStatus(status: string)
 {
     await this.prspage.evaluate(()=> {
        (document.body.style as any).zoom = '75%';
     })
     await this.prspage.waitForTimeout(5000);
     await this.prspage.locator("//i/following-sibling::span").hover({timeout: 10000});
     await expect(this.prspage.locator("//i/following-sibling::span")).toHaveText(status);
     await this.prspage.reload();
    //  await this.prspage.evaluate(()=> {
    //     (document.body.style as any).zoom = '90%';
    //  })
 }
//_________________________________________________________________________________________________
    /**
   * This method will ok button of save prompt
   *
   *
   */
     async clickOk()
     {
 
         await this.prspage.getByRole(...this.OkButton).click();
     }
//_________________________________________________________________________________________________
    
    
}
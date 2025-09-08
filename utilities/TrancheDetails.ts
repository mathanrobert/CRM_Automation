import { InputTextGenerators } from "./InputTextGenerators";

export class TrancheDetails {
    TrancheName?: string;
    FacilityLimitEUR?: string;
    FacilityTerminationDate?: string;
    FacilityTerminationDateForInvestmentLoansEaPSMECI?: string;
    EBRDMaximumContractualRiskParticipation?: string;
    PortfolioCapPercent?: string;
    EBRDMaximumRiskParticipation?: string;
    EBRDsSharePercent?: string;
    RiskSharingFeePerAnnualPercent?: string;
    RevolvingCreditLines?: string;
    FrontEndFeePercent?: string;
    BasisForAccrualOfRiskSharingFeeOnRevolvingCreditLines?: string;
    InitialSubLoanLeasesAmount?: string;
    MaxShareSubLoanLeasesOriginatedAfterMandateLetterDatePercent?: string;
    MaxEaPSMECShareInTheFacilityAmountPercent?: string;
    MaxShareOfNonLoanExposuresInTheInitialSubLoanLeaseAmountPercent?: string;
    MaxSubLoanLeaseAmountEUR?: string;
    InclusionPeriodStartDate?: string;
    InclusionPeriodEndDate?: string;
    // InclusionPeriodEndDate_Renter?: string;
    EffectivenessDate?: string;
    CommitmentDate?: string;
    PreFinalPaymentRequestSubmissionDate?: string;
    FinalPaymentRequestSubmissionDate?: string;
    SubLoanLeaseRecoveryTerminationDateAgreementTerminationDate?: string;
    MaxSubLoanLeaseAmountPercentOfTheInitialSubLoanLeaseAmountPercent?: string;
    MaxTenorOfEBRDGuaranteeForNonLongTermFinancingYearsSinceEndOfInclusionPeriod?: string;
    MaxTenorOfEBRDGuaranteeForTheLongTermFinancingYearsSinceEndOfInclusionPeriod?: string;
    // TrancheSetUpStatus?: string;
    NumberOfReportsExpectedInInclusionPeriod?: string;
    FirstReportStartDate?: string;
    FirstReportEndDate?: string;
    SecondReportStartDate?: string;
    SecondReportEndDate?: string;
    MaxShareLongTermInvestmentFinancingInTheFacilityAmountPercent?: string;
    MinFoodSecurityShareInTheFacilityLimitPercent?: string;
    MaxShareNewSubBorrowersInFacilityLimitPercent?: string;
    AverageSizeOfTheSubLoanLeaseAgreementPercentOfTheFacilityLimitPercent?: string;

    constructor(TrancheName: string)
    {
        this.TrancheName = TrancheName;
        this.FacilityLimitEUR = InputTextGenerators.generateRandom8DigitCurrencyAsString();
        this.FacilityTerminationDate = InputTextGenerators.addDaysToDate(-1);
        this.FacilityTerminationDateForInvestmentLoansEaPSMECI = InputTextGenerators.addDaysToDate(-61);
        this.EBRDMaximumContractualRiskParticipation = InputTextGenerators.generateRandomIntegerAsNumber(10,200)+".21";
        this.PortfolioCapPercent = InputTextGenerators.generateRandomPercentAsString();
        this.EBRDMaximumRiskParticipation = InputTextGenerators.generateRandomIntegerAsNumber(10,200)+".12";
        this.EBRDsSharePercent = InputTextGenerators.generateRandomPercentAsString();
        this.RiskSharingFeePerAnnualPercent = InputTextGenerators.generateRandomPercentAsString();
        this.RevolvingCreditLines = "No";
        this.FrontEndFeePercent = InputTextGenerators.generateRandomPercentAsString();
        this.BasisForAccrualOfRiskSharingFeeOnRevolvingCreditLines = "Limit";
        this.InitialSubLoanLeasesAmount = InputTextGenerators.generateRandom8DigitCurrencyAsString();
        this.MaxShareSubLoanLeasesOriginatedAfterMandateLetterDatePercent = InputTextGenerators.generateRandomPercentAsString();
        this.MaxEaPSMECShareInTheFacilityAmountPercent = InputTextGenerators.generateRandomPercentAsString();
        this.MaxShareOfNonLoanExposuresInTheInitialSubLoanLeaseAmountPercent = InputTextGenerators.generateRandomPercentAsString();
        this.MaxSubLoanLeaseAmountEUR = InputTextGenerators.generateRandom8DigitCurrencyAsString();
        this.InclusionPeriodStartDate = InputTextGenerators.addDaysToDate(-81);
        this.InclusionPeriodEndDate = InputTextGenerators.addDaysToDate(-1);
        this.EffectivenessDate = InputTextGenerators.addDaysToDate(-63);
        this.CommitmentDate = InputTextGenerators.addDaysToDate(-63);        
        this.PreFinalPaymentRequestSubmissionDate = InputTextGenerators.addDaysToDate(0);
        this.FinalPaymentRequestSubmissionDate = InputTextGenerators.addDaysToDate(1);
        this.SubLoanLeaseRecoveryTerminationDateAgreementTerminationDate = InputTextGenerators.addDaysToDate(4);
        this.MaxSubLoanLeaseAmountPercentOfTheInitialSubLoanLeaseAmountPercent = InputTextGenerators.generateRandomPercentAsString();
        this.MaxTenorOfEBRDGuaranteeForNonLongTermFinancingYearsSinceEndOfInclusionPeriod = InputTextGenerators.generateRandomIntegerAsNumber(1,5)+"";
        this.MaxTenorOfEBRDGuaranteeForTheLongTermFinancingYearsSinceEndOfInclusionPeriod = InputTextGenerators.generateRandomIntegerAsNumber(1,5)+"";
        
        this.NumberOfReportsExpectedInInclusionPeriod = "2";
        this.FirstReportStartDate = InputTextGenerators.addDaysToDate(-71);
        this.FirstReportEndDate = InputTextGenerators.addDaysToDate(-56);
        this.MaxShareLongTermInvestmentFinancingInTheFacilityAmountPercent = InputTextGenerators.generateRandomPercentAsString();
        this.MinFoodSecurityShareInTheFacilityLimitPercent = InputTextGenerators.generateRandomPercentAsString();
        this.MaxShareNewSubBorrowersInFacilityLimitPercent = InputTextGenerators.generateRandomPercentAsString();
        this.AverageSizeOfTheSubLoanLeaseAgreementPercentOfTheFacilityLimitPercent = InputTextGenerators.generateRandomPercentAsString();
        
    }
}

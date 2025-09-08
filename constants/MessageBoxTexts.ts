export interface MessageBoxTexts {
    title?: string,
    description?: string,
    message?: string,
    ok?: string,
    cancel?: string;
  }
//_________________________________________________________________________________________________
  
  export const DeactivateAccountMessageBoxTexts: MessageBoxTexts = {      
    title: "Confirm Deactivation",
    description: "Do you want to deactivate the selected 1 Account? You can reactivate it later, if you wish.",
    message: "This action will set the Account as inactive. There may be records in the system that continue to reference these inactive records.",
    ok: "Deactivate",
    cancel: "Cancel"
  };
//_________________________________________________________________________________________________

  export const ActivateAccountMessageBoxTexts: MessageBoxTexts = {      
    title: "Confirm Account Activation",
    description: "Are you sure you want to activate the selected 1 Account?",
    message: "This will set the Account to the Active state.",
    ok: "Activate",
    cancel: "Cancel"
  };
//_________________________________________________________________________________________________

  export const ApproveReportMessageBoxTexts: MessageBoxTexts = {      
    title: "Approve report",
    description: "Are you sure you want to approve the report?",
    message: "",
    ok: "Approve",
    cancel: "Cancel"
  };
//_________________________________________________________________________________________________
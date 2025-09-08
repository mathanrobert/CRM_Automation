Feature: PRS PFI Account 

    PRS PFI Account creation and status update
    @PRSalone
    @sanity
    Scenario: PRS PFI Account creation
        Given PRS User logs in and navigates to "PFI" page
        When PRS user creates a new PFI's Account
        Then PRS lists the newly created PFI's Account listed in active PFI tables
        And PRS user deactivates the newly created PFI's Account
        And PRS User navigates to "PFI" page
        Then PRS lists the newly created PFI's Account listed in inactive PFI tables
        And PRS user activates the newly created PFI's Account
        And PRS User navigates to "PFI" page
        Then PRS lists the newly created PFI's Account listed in active PFI tables
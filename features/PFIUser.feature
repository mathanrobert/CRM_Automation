Feature: PRS PFI User 

    PRS PFI User creation update
    @PRSalone
    @sanity
    Scenario: PRS PFI User creation
        Given PRS User logs in and navigates to "PFI" page
        When PRS User creates a new Account and creates an user for it
        Then PRS saves the newly created PFI user with inputted details
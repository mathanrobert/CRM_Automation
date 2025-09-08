@mode:serial
Feature: PRS PFI Project 

    PRS PFI Project creation 
    @PRSalone
    @sanity
    Scenario: PRS PFI Project creation - Project Team Info
        Given PRS User logs in and navigates to "Projects" page
        When PRS User inititates a new project
        Then PRS Project has valid Project Team Info
        
    @PRSalone
    @sanity
    Scenario: PRS PFI Project creation - Tranche
        Given PRS User logs in and navigates to "Projects" page
        When PRS User inititates a new project
        And PRS User selects and fill Tranche "A"
        Then PRS Project's Tranche "A" has valid values with "Incomplete" Status

    @all
    @sanity
    Scenario: PRS PFI Project creation - Document upload
        Given Users logs in using test login
        When Set the Grace period for "Inclusion" Report
        And PRS User navigates to "Projects" page
        And PRS User inititates a new project
        And PRS User navigates to project's eligibilty criteria tab
        And PRS User is able to disables all ECs for "Tranche A"
        And PRS User is able to disables all ECs for "Tranche B"
        And PRS User selects and fill Tranche "A"
        And PRS User selects and fill Tranche "B"
        And PRS User navigates to project's document tab
        And PRS User is able to upload project's document
        | Tranche | Document |
        | Tranche A | Effectiveness Notice |
        | Tranche A | Mandate Letter |
        | Tranche A | Agreement |
        | Tranche A | Certificate of Incumbency |
        | Tranche B | Commitment Notice |
        Then PRS Project's Tranche "A" has valid values with "Complete" Status
        And PRS Project's Tranche "B" has valid values with "Complete" Status        
        When External User selects created Project
        # When External User selects Project  - shortcut 
        And External User selects uploads 1st Inclusion Report for "Tranche A"
        Then External portal updates the status of 1st Inclusion Report to "Awaiting Compliance" and "Awaiting Approval"
        And PRS User navigates to project's document tab
        And PRS User is able to upload project's document
        | Tranche | Document |
        | Tranche A | First Report - Written Representation |
        Then External portal updates the status of 1st Inclusion Report to "Completed" and "Awaiting Approval"
        # When PRS User navigates to project  - shortcut
        And PRS User "Approves" the "Tranche A"'s "1st Inclusion" report
        Then External portal updates the status of 1st Inclusion Report to "Completed" and "Approved"

        Scenario: excel
        Given 1st Inclusion report date updated 
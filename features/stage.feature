Feature: PRS Stage

    PRS Stage creation/updation page
    @PRSalone
    @sanity
    Scenario Outline: PRS stage creation with "<DateRange>" date range, Active Status
        Given PRS User logs in and navigates to "Stages" page
        When PRS User creates new stage with "<DateRange>" date range
        Then PRS has the last created Stage listed in Active Stages table
        And PRS should list the newly created stage in a new project
        Examples:
            | DateRange | 
            | no  | 
            | current  | 
    @PRSalone
    @sanity
    Scenario Outline: PRS stage creation with "<DateRange>" date range, Inactive Status
        Given PRS User logs in and navigates to "Stages" page
        When PRS User creates new stage with "<DateRange>" date range
        Then PRS has the last created Stage listed in Inactive Stages table
        And PRS should not list the newly created stage in a new project
        Examples:
            | DateRange | 
            | past  | 
            | future  | 
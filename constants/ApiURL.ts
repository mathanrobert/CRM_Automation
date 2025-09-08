export enum PRSApiURLs{
    PRSOperationsOpsIDURLStart="/api/data/v9.0/prs_operationses?$select=prs_operationsid,prs_operationid&$filter=(prs_operationid%20eq%20%27",
    PRSOperationsOpsIDURLEnd = "%27%20and%20_prs_prsproject_value%20ne%20null%20)",
    PRSOperationsOpsIDDeleteURL = "/api/data/v9.0/prs_operationses",
    PRSAdminCountry = "/api/data/v9.0/prs_countries",
    PRSAdminUkraineCountryID = "/api/data/v9.0/prs_countries?$select=prs_name,prs_countryid&$filter=prs_name%20eq%20%27Ukraine%27",
};
//_________________________________________________________________________________________________

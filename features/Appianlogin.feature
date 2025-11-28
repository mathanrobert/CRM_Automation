Feature: Login Feature
    As a user
    I want to log in to my account
    So that I can access my dashboard

  @sanity
  Scenario: Validate Appian Login with OL user
    Given the user logs in using "OL" user

  Scenario: Validate Appian Login with TCLM user
    Given the user logs in using "TCLM" user

  Scenario: Validate Appian Login with BASHQ user
    Given the user logs in using "BASHQ" user
Feature: validate login functionality

@smoke
Scenario: Validate login page
    Given Login to the URL 
    When enter the username "standard_user"
    And enter the password "secret_sauce"
    Then it should navigate to the homepage



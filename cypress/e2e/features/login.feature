Feature: Login Feature

    Feature This feture test initial Login
    
    
    Scenario: Success Login
    Given user visit the loginPage
    When user input username and password
    And click on submit button
    Then user should access the panel
    
Feature: List of users
  Want to see a list of all users

  Scenario: List of all users
    Given the API is nunning
    When I send a GET request to "/dev/get-users"
    Then I should receive a list of users
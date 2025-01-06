Feature: Get a user
  Wants to get a specific user
  
  Scenario Outline: Get an existing user by ID with a valid document information
    Given a user with document type "<documentType>" and document number "<documentNumber>"
    When I send a GET request to "/dev/get-user-by-id" for get an user by document number
    Then I should receive the user info assosied with the document number
  
  Examples:
    | documentType   | documentNumber |
    | PP             | 893839904839   |
  
  Scenario: Get and empty object when search an unexisting user
    Given a user with document type "PP" and unexisting document number "000000000"
    When I send a GET request for get "/dev/get-user-by-id"
    Then I should receive a empty object

  
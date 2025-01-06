Feature: Get all posts by user
  Wants to get the posts list for a specific user
  
  Scenario Outline: Get a list of posts when provides a document type and number of an existing user
    Given a user with document "<documentType>" and number "<documentNumber>"
    When I send a GET request to endpoint "/dev/get-post"
    Then I should receive a list of posts associed to a user with the document number

  Examples:
    | documentType   | documentNumber |
    | PP             | 893839904839   |
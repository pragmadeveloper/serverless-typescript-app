Feature: Create a new post on DynamoDB
  Want Create a new post

  Scenario: Crate a new post succesfuly
    Given I have the new post data
    When I send a POST method request to "/dev/create-post"
    Then I should create a post in data base succesfuly
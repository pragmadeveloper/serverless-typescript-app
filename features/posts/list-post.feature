Feature: List of posts
  Want to see a list of all posts

  Scenario: List of all posts
    Given the API posts is nunning
    When I send a GET method request to "/dev/get-all-posts"
    Then I should receive a list of posts
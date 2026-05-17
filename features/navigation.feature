@ui @smoke @navigation
Feature: Global navigation
  Primary header navigation across Automation Exercise pages.
  Site under test: https://automationexercise.com

  Scenario Outline: Header exposes core shop and help destinations
    Given an Automation Exercise visitor opens the home route "/"
    When they use the top navigation to open "<destination>"
    Then they land on path "<expected_path>"

    Examples:
      | destination   | expected_path |
      | Home          | /             |
      | Products      | /products     |
      | Cart          | /view_cart    |
      | Signup / Login| /login        |
      | Test Cases    | /test_cases   |
      | API Testing   | /api_list     |
      | Contact us    | /contact_us   |

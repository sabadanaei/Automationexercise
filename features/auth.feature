@ui @smoke @regression
Feature: Login and signup entry
  Combined signup/login experience for Automation Exercise customers.
  Site under test: https://automationexercise.com

  Scenario Outline: Visitor reaches the combined login and signup screen
    Given an Automation Exercise visitor opens the login route "<route>"
    When the combined auth view has loaded
    Then the heading "Login to your account" is shown
    And the section "New User Signup!" is shown

    Examples:
      | route  | sample_notes                                              |
      | /login | primary auth URL from the header                          |
      | /signup | alternate URL; same Signup / Login page layout per site |

  Scenario Outline: Login with invalid credentials shows an error
    Given a registered Automation Exercise user is on "/login"
    When they submit login with email "<email>" and password "<password>"
    Then an authentication error message is displayed

    Examples:
      | email              | password   | sample_notes            |
      | wrong@test.com     | badpass    | unknown user          |
      | invalid-email      | 123456     | malformed email field |

  Scenario Outline: Visitor navigates from auth page to products
    Given an Automation Exercise visitor opens the login route "/login"
    When they follow the main navigation link labeled for "<area>"
    Then they land on path "<expected_path>"

    Examples:
      | area        | expected_path |
      | products    | /products     |
      | cart        | /view_cart    |
      | contact us  | /contact_us   |

@ui @regression @checkout @e2e
Feature: Checkout journey (logged-in customer)
  High-level purchase flow on Automation Exercise (requires an authenticated session).
  Site under test: https://automationexercise.com

  Scenario Outline: Logged-in user can proceed toward order placement
    Given a logged-in Automation Exercise user with email "<email>" is on "/view_cart"
    And the cart contains product id "<product_id>" with quantity "<quantity>"
    When they proceed to checkout
    Then the checkout step "<step_name>" is displayed

    Examples:
      | email           | product_id | quantity | step_name      | sample_notes                    |
      | user@example.com | 1         | 1        | address/payment | placeholder; use test account   |

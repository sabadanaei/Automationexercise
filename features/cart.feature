@ui @regression @cart
Feature: Shopping cart
  Cart and pre-checkout messaging on Automation Exercise.
  Site under test: https://automationexercise.com

  Scenario Outline: Empty cart explains next steps
    Given an Automation Exercise visitor opens the cart route "<route>"
    When the cart page has loaded
    Then the empty-cart message is shown
    And a link to start shopping on products is offered

    Examples:
      | route      | sample_notes                           |
      | /view_cart | default cart when nothing was added yet |

  Scenario Outline: User can reach cart from global navigation
    Given an Automation Exercise visitor opens the home route "/"
    When they open the cart from the header
    Then they land on path "<cart_path>"

    Examples:
      | cart_path  |
      | /view_cart |

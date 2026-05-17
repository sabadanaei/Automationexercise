@ui @smoke @regression
Feature: Home page
  Public landing experience for the Automation Exercise demo store.
  Site under test: https://automationexercise.com

  Scenario Outline: Visitor sees core home navigation
    Given an Automation Exercise visitor opens the home route "<route>"
    When the home page has loaded
    Then the store logo is visible
    And the Home menu entry is visible
    And the Products menu entry is visible

    Examples:
      | route | sample_notes                                            |
      | /     | default landing; BASE_URL https://automationexercise.com |

  Scenario Outline: Visitor can open practice resources linked from the home content
    Given an Automation Exercise visitor opens the home route "/"
    When they open the resource at relative path "<path>"
    Then they land on a page whose path contains "<path_segment>"

    Examples:
      | path        | path_segment |
      | /test_cases | test_cases   |
      | /api_list   | api_list     |

  Scenario Outline: Visitor opens a product category from the home page taxonomy
    Given an Automation Exercise visitor opens the home route "/"
    When they browse category products for category id "<category_id>"
    Then the category products listing loads for category id "<category_id>"

    Examples:
      | category_id | sample_notes        |
      | 4           | Dress under Women   |
      | 5           | Tops & Shirts group |

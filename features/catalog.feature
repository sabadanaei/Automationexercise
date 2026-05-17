@ui @regression @catalog
Feature: Product catalog
  Browse and inspect products on Automation Exercise.
  Site under test: https://automationexercise.com

  Scenario Outline: All products page lists sellable items
    Given an Automation Exercise visitor opens the products route "<route>"
    When the catalog has loaded
    Then the heading "All Products" is visible
    And at least one product card with price is listed

    Examples:
      | route     | sample_notes      |
      | /products | canonical listing |

  Scenario Outline: Product detail shows stock and price for a known item
    Given an Automation Exercise visitor opens product details for id "<product_id>"
    When the product detail page has loaded
    Then the product name "<product_name>" is shown
    And availability shows as "<availability>"

    Examples:
      | product_id | product_name | availability |
      | 1          | Blue Top     | In Stock     |

  Scenario Outline: Category listing shows items for a category
    Given an Automation Exercise visitor opens category products id "<category_id>"
    When the category listing has loaded
    Then the URL or content reflects category id "<category_id>"

    Examples:
      | category_id | sample_notes         |
      | 4           | Dress (Women)        |
      | 5           | Tops & Shirts groups |

  Scenario Outline: Featured home item can be added to cart from listing context
    Given an Automation Exercise visitor opens the home route "/"
    When they add the featured product "<product_name>" to the cart from the home listing
    Then the cart reflects that "<product_name>" was added

    Examples:
      | product_name | sample_notes              |
      | Blue Top     | appears in Features Items |

@ui @regression @contact
Feature: Contact us
  Contact and feedback form on Automation Exercise.
  Site under test: https://automationexercise.com

  Scenario Outline: Contact page shows form sections for testing
    Given an Automation Exercise visitor opens the contact route "<route>"
    When the contact page has loaded
    Then the heading "Contact Us" is visible
    And the "Get In Touch" section is visible
    And the "Feedback For Us" section is visible

    Examples:
      | route       | sample_notes      |
      | /contact_us | footer and header |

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
      | route   | sample_notes                                              |
      | /login  | primary auth URL from the header                          |
      | /signup | alternate URL; same Signup / Login page layout per site   |

  Scenario Outline: Login with invalid credentials shows an error
    Given a registered Automation Exercise user is on "/login"
    When they submit login with email "<email>" and password "<password>"
    Then an authentication error message is displayed

    Examples:
      | email          | password | sample_notes            |
      | wrong@test.com | badpass  | unknown user            |
      | invalid-email  | 123456   | malformed email field   |

  Scenario Outline: Visitor navigates from auth page to products
    Given an Automation Exercise visitor opens the login route "/login"
    When they follow the main navigation link labeled for "<area>"
    Then they land on path "<expected_path>"

    Examples:
      | area       | expected_path |
      | products   | /products     |
      | cart       | /view_cart    |
      | contact us | /contact_us   |

  @regression
  Scenario Outline: Login failure shows the standard site error copy
    Given an Automation Exercise visitor opens the login route "/login"
    When they submit login with email "<email>" and password "<password>"
    Then the text "Your email or password is incorrect!" is visible

    Examples:
      | email           | password | sample_notes   |
      | wrong@test.com  | badpass  | unknown user   |
      | nobody@test.com | wrongpwd | unknown mailbox |

  @regression
  Scenario Outline: Login with empty or incomplete fields shows validation
    Given an Automation Exercise visitor opens the login route "/login"
    When they attempt login with email "<email>" and password "<password>"
    Then login field validation is indicated

    Examples:
      | email     | password | sample_notes       |
      |           |          | both empty         |
      | a@b.com   |          | password missing   |
      |           | secret   | email missing      |

  @regression
  Scenario Outline: Login with malformed email shapes surfaces validation or auth failure
    Given an Automation Exercise visitor opens the login route "/login"
    When they submit login with email "<email>" and password "<password>"
    Then an authentication error message is displayed

    Examples:
      | email           | password | sample_notes      |
      | not-an-email    | badpass  | no at-sign        |
      | a@              | badpass  | incomplete domain |
      | @@dup@test.com  | badpass  | repeated at-sign  |

  @regression
  Scenario: Login with leading and trailing spaces in the email field
    Given an Automation Exercise visitor opens the login route "/login"
    When they submit login with a padded email address and password "any-nonempty"
    Then an authentication error message is displayed

  @regression
  Scenario: Signup with an email that already exists shows duplicate registration error
    Given an Automation Exercise visitor opens the login route "/login"
    When they submit signup using an email address that is already registered
    Then the text "Email Address already exist!" is visible

  @regression
  Scenario Outline: Signup with missing required signup data shows validation
    Given an Automation Exercise visitor opens the login route "/login"
    When they submit new user signup with name "<name>" email "<email>" and password "<password>"
    Then signup field validation is indicated

    Examples:
      | name | email       | password | sample_notes      |
      |      | u@mail.test | Pwd-1    | name missing      |
      | Jane |             | Pwd-1    | email missing     |
      | Jane | u@mail.test |          | password missing  |

  @regression
  Scenario: Logged-in customer opening the login URL sees session-aware chrome
    Given an Automation Exercise customer has an active session
    When they open the login route "/login"
    Then the header shows they are logged in or offers Logout

  @regression
  Scenario: Login after account removal is rejected
    Given an Automation Exercise customer whose account was deleted
    When they submit login with their former email and password
    Then an authentication error message is displayed

  @regression
  Scenario: Rapid consecutive login attempts do not corrupt the auth form
    Given an Automation Exercise visitor opens the login route "/login"
    When they trigger the login submit control twice without waiting for navigation
    Then the login form remains actionable and shows a single coherent result

  # Full two-screen registration as implemented on https://automationexercise.com :
  # 1) /login — "New User Signup!" with display name + email → Signup
  # 2) /signup — Enter Account Information + Address Information → Create Account
  # 3) /account_created — "Account Created!"
  #
  # Note: the country list does not include Iran; use an available option (India, United States, Canada,
  # Australia, Israel, New Zealand, Singapore) while entering the intended city/state (e.g. Semnan).
  # Automation must use a unique email each run (duplicate → "Email Address already exist!" on step 1).
  @ui @e2e @regression
  Scenario: End-to-end registration for Mrs Saba Danaei reaches account created
    Given cookie or consent overlays are dismissed if they block the auth forms
    And an Automation Exercise visitor opens the login route "/login"
    When they enter display name "Saba" and a unique signup email on New User Signup
    And they submit the first signup step
    Then the path is "/signup" and "Enter Account Information" is shown
    When they choose title "Mrs."
    And they set password "123456"
    And they set date of birth to day 19 month "July" year 1995
    And they leave "Sign up for our newsletter!" and partner offers unchecked
    And they set address first name "saba" last name "danaei" and leave company empty
    And they set street address to "15 Shohada Alley, Unit 3" and leave address line 2 empty
    And they choose country "India" from the country list
    And they set state "Semnan" city "Semnan" zipcode "3513137131" and mobile "09123456789"
    And they submit Create Account
    Then the path is "/account_created"
    And the message "Account Created!" is shown
    When they click Continue on the account created confirmation
    And they open the storefront path "/logout"
    And an Automation Exercise visitor opens the login route "/login"
    When they submit login with the signup email and password retained from registration
    Then the storefront shows they logged in successfully

  # Validates the storefront guard where credentials stay unusable until the post-success Continue action.
  # If this scenario fails intermittently against the live site, confirm actual registration semantics.
  @regression @e2e
  Scenario: Skipping Continue on account created rejects login until registration is finalized
    Given cookie or consent overlays are dismissed if they block the auth forms
    And an Automation Exercise visitor opens the login route "/login"
    When they enter display name "Saba" and a unique signup email on New User Signup
    And they submit the first signup step
    Then the path is "/signup" and "Enter Account Information" is shown
    When they choose title "Mrs."
    And they set password "123456"
    And they set date of birth to day 19 month "July" year 1995
    And they leave "Sign up for our newsletter!" and partner offers unchecked
    And they set address first name "saba" last name "danaei" and leave company empty
    And they set street address to "15 Shohada Alley, Unit 3" and leave address line 2 empty
    And they choose country "India" from the country list
    And they set state "Semnan" city "Semnan" zipcode "3513137131" and mobile "09123456789"
    And they submit Create Account
    Then the path is "/account_created"
    And the message "Account Created!" is shown
    When they open the storefront path "/logout"
    And an Automation Exercise visitor opens the login route "/login"
    When they submit login with the signup email and password retained from registration
    Then incorrect login credential messaging matching the storefront copy is displayed

@ui
Feature: Step1 - Login Shop
  As a shopper
  I want to log in with my credentials
  So that I can access the products and shopping cart

  Background:
    Given I navigate to the Login - Shop page

  @positive
  Scenario: Successful login with valid credentials
    When I login with email "admin@admin.com" and password "admin123"
    Then I should be logged in and see the shopping cart

  @negative
  Scenario Outline: Failed login with invalid credentials
    When I login with email "<email>" and password "<password>"
    Then I should see an error message "Bad credentials! Please try again! Make sure that you've registered."

    Examples:
      | email           | password   |
      | admin@admin.com | wrongpass  |
      | wrong@admin.com | admin123   |
      | wrong@admin.com | wrongpass  |

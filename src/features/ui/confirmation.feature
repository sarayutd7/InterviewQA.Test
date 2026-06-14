@ui
Feature: Step4 - Order Confirmation
  As a shopper who submitted an order
  I want to see my shipping address on the confirmation message
  So that I can verify where my order will be shipped

  Background:
    Given I navigate to the Login - Shop page
    And I login with email "admin@admin.com" and password "admin123"
    And the product list has finished loading
    And I add the 1st product to the cart with quantity 1
    And I click the "PROCEED TO CHECKOUT" button
    And I fill in the shipping details
      | phone   | 0812345678          |
      | street  | 5876 Little Streets |
      | city    | Bangkok             |
      | country | Thailand            |
    And I click the "Submit Order" button

  @positive
  Scenario: Confirmation message displays the address in "Street, City - Country" format
    Then the confirmation message should display the address as "5876 Little Streets, Bangkok - Thailand"

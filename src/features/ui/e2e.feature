@ui @e2e
Feature: End to End - Login, Add to Cart, Submit Order

  @positive
  Scenario: Complete shopping flow from login to order confirmation
    Given I navigate to the Login - Shop page
    When I login with email "admin@admin.com" and password "admin123"
    Then I should be logged in and see the shopping cart
    Given the product list has finished loading
    When I add the 1st product to the cart with quantity 2
    And I add the 2nd product to the cart with quantity 3
    Then the cart total should equal the sum of price multiplied by quantity for each item
    When I click the "PROCEED TO CHECKOUT" button
    Then the shipping details form should be displayed
    When I fill in the shipping details
      | phone   | 0812345678          |
      | street  | 5876 Little Streets |
      | city    | Bangkok             |
      | country | Thailand            |
    And I click the "Submit Order" button
    Then the order confirmation message should be displayed
    And the confirmation message should display the address as "5876 Little Streets, Bangkok - Thailand"

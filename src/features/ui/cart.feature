@ui
Feature: Step2 - Shopping Cart
  As a logged in shopper
  I want to add items to my cart with a given quantity
  So that the total cost is calculated correctly before checkout

  Background:
    Given I navigate to the Login - Shop page
    And I login with email "admin@admin.com" and password "admin123"
    And the product list has finished loading

  @positive
  Scenario: Add items to cart and validate the total price
    When I add the 1st product to the cart with quantity 2
    And I add the 2nd product to the cart with quantity 3
    Then the cart total should equal the sum of price multiplied by quantity for each item
    When I click the "PROCEED TO CHECKOUT" button
    Then the shipping details form should be displayed

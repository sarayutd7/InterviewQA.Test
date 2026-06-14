@ui
Feature: Step3 - Shopping Details
  As a logged in shopper with items in my cart
  I want to submit my shipping details
  So that my order can be registered

  Background:
    Given I navigate to the Login - Shop page
    And I login with email "admin@admin.com" and password "admin123"
    And the product list has finished loading
    And I add the 1st product to the cart with quantity 1
    And I click the "PROCEED TO CHECKOUT" button

  @positive
  Scenario: Submit order when all required fields are filled in
    When I fill in the shipping details
      | phone   | 0812345678          |
      | street  | 5876 Little Streets |
      | city    | Bangkok             |
      | country | Thailand            |
    And I click the "Submit Order" button
    Then the order confirmation message should be displayed

  @negative
  Scenario Outline: Cannot submit order when a required field is missing
    When I fill in the shipping details
      | phone   | <phone>   |
      | street  | <street>  |
      | city    | <city>    |
      | country | <country> |
    And I click the "Submit Order" button
    Then the shipping details form should remain displayed

    Examples:
      | phone      | street               | city    | country             |
      |            | 5876 Little Streets  | Bangkok | Thailand            |
      | 0812345678 |                      | Bangkok | Thailand            |
      | 0812345678 | 5876 Little Streets  |         | Thailand            |
      | 0812345678 | 5876 Little Streets  | Bangkok | Select a country... |

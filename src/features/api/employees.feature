@api
Feature: Employees API
  As a client of the QA Practice API
  I want to create and retrieve employees
  So that the employee directory can be managed

  @positive
  Scenario: Create a new employee with valid data returns 201
    When I send a POST request to "/api/v1/employees" with body:
      """
      {
        "firstName": "John",
        "lastName": "Doe",
        "email": "john.doe@example.com",
        "contactNumber": "0812345678"
      }
      """
    Then the response status code should be 201

  @negative
  Scenario: Create a new employee with an invalid email returns 400
    When I send a POST request to "/api/v1/employees" with body:
      """
      {
        "firstName": "John",
        "lastName": "Doe",
        "email": "invalid-email",
        "contactNumber": "0812345678"
      }
      """
    Then the response status code should be 400
    And the response body should contain a "defaultMessage" for field "email" with the message "must be a well-formed email address"

  @positive
  Scenario: Get an existing employee by ID returns 200
    Given an employee exists in the system
    When I send a GET request to the created employee
    Then the response status code should be 200

  @negative
  Scenario: Get a non-existing employee by ID returns 404
    When I send a GET request to "/api/v1/employees/999999"
    Then the response status code should be 404
    And the response body message should be "Employee not found with ID 999999"

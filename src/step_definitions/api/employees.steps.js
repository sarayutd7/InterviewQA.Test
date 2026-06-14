const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const apiClient = require('../../support/apiClient');

When('I send a POST request to {string} with body:', async function (path, body) {
  this.response = await apiClient.post(path, JSON.parse(body));
});

Given('an employee exists in the system', async function () {
  const response = await apiClient.post('/api/v1/employees', {
    firstName: 'Jane',
    lastName: 'Smith',
    email: `jane.smith.${Date.now()}@example.com`,
    contactNumber: '0898765432',
  });
  this.createdEmployee = response.data;
});

When('I send a GET request to the created employee', async function () {
  this.response = await apiClient.get(`/api/v1/employees/${this.createdEmployee.id}`);
});

When('I send a GET request to {string}', async function (path) {
  this.response = await apiClient.get(path);
});

Then('the response status code should be {int}', function (statusCode) {
  expect(this.response.status).toBe(statusCode);
});

Then('the response body should contain a {string} for field {string} with the message {string}', function (
  fieldKey,
  fieldName,
  expectedText
) {
  const body = this.response.data;
  const errors = body.errors || (Array.isArray(body) ? body : [body]);
  const fieldError = errors.find((e) => e.field === fieldName) || errors[0];
  expect(fieldError[fieldKey]).toContain(expectedText);
});

Then('the response body message should be {string}', function (expectedMessage) {
  expect(this.response.data.message).toBe(expectedMessage);
});

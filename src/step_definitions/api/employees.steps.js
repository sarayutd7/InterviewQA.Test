const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const apiClient = require('../../support/apiClient');

When('I send a POST request to {string} with body:', async function (path, body) {
  this.response = await apiClient.post(path, JSON.parse(body));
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
  const errors = this.response.data.errors;
  const fieldError = errors.find((e) => e.field === fieldName);
  expect(fieldError[fieldKey]).toContain(expectedText);
});

Then('the response body should be {string}', function (expectedBody) {
  expect(this.response.data).toBe(expectedBody);
});

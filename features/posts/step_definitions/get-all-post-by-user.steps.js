const assert = require('assert');
const axios = require('axios');
const { Given, When, Then } = require('@cucumber/cucumber');

Given('a user with document {string} and number {string}', async (documentType, documentNumber) => {
  this.documentType = documentType;
  this.documentNumber = documentNumber;
});

When('I send a GET request to endpoint {string}', async (endpoint) => {
  this.response = await axios.get(`http://localhost:3000${endpoint}?documentTypeAndNumber=${this.documentType}-${this.documentNumber}`);
});

Then('I should receive a list of posts associed to a user with the document number', () => {
  const postsLength = this.response.data.data.length;
  assert.ok(postsLength > 0)
});
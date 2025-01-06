const assert = require('assert');
const axios = require('axios');
const { Given, When, Then } = require('@cucumber/cucumber');

Given('a user with document type {string} and document number {string}', async (documentType, documentNumber) => {
  this.documentType = documentType;
  this.documentNumber = documentNumber;
});

Given('a user with document type {string} and unexisting document number {string}', async (documentType, documentNumber) => {
  this.documentType = documentType;
  this.documentNumber = documentNumber;
});

When('I send a GET request to {string} for get an user by document number', async (endpoint) => {
  this.response = await axios.get(`http://localhost:3000${endpoint}?identificationType=${this.documentType}&identificationNumber=${this.documentNumber}`);
});

When('I send a GET request for get {string}', async (endpoint) => {
  this.response = await axios.get(`http://localhost:3000${endpoint}?identificationType=${this.documentType}&identificationNumber=${this.documentNumber}`);
});

Then('I should receive the user info assosied with the document number', () => {
  const user = this.response.data.data;
  assert.strictEqual(user.documentNumber, this.documentNumber)
});

Then('I should receive a empty object', () => {
  const user = this.response.data.data;
  assert.deepStrictEqual(user, {})
});
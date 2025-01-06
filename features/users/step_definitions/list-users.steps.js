const assert = require('assert');
const axios = require('axios');
const { Given, When, Then } = require('@cucumber/cucumber');

Given('the API is nunning', async () => {
  this.response = await axios.get('http://localhost:3000/dev/get-users');
  assert.strictEqual(this.response.data.statusCode, 200);
});

When('I send a GET request to {string}', async (endpoint) => {
  this.response = await axios.get(`http://localhost:3000${endpoint}`);
});

Then('I should receive a list of users', () => {
  const usersLength = this.response.data.data.length;
  assert.ok(usersLength > 0)
});
const assert = require('assert');
const axios = require('axios');
const { Given, When, Then } = require('@cucumber/cucumber');

Given('the API posts is nunning', async () => {
  this.response = await axios.get('http://localhost:3000/dev/get-all-posts');
  assert.strictEqual(this.response.data.statusCode, 200);
});

When('I send a GET method request to {string}', async (endpoint) => {
  console.log('endpoint', endpoint);
  this.response = await axios.get(`http://localhost:3000${endpoint}`);
});

Then('I should receive a list of posts', () => {
  const postsLength = this.response.data.data.length;
  assert.ok(postsLength > 0)
});
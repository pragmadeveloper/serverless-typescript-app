const assert = require('assert');
const axios = require('axios');
const { Given, When, Then } = require('@cucumber/cucumber');
let newPost={}

Given('I have the new post data', async () => {
   newPost = {"documentTypeAndNumber":"PP-893839904839",
    "title":"Test title 8",
    "description":"This is a short descriptions about create post 8"}
});

When('I send a POST method request to {string}', async (endpoint) => {
   let data=newPost;
   this.response = await axios.post(`http://localhost:3000${endpoint}`, data);
});

Then('I should create a post in data base succesfuly', () => {
  const newpost = this.response.data
  assert.ok(newpost);
});
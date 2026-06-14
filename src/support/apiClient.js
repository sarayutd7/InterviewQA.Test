const axios = require('axios');

const baseURL = process.env.API_BASE_URL || 'http://localhost:8887';

module.exports = axios.create({
  baseURL,
  validateStatus: () => true,
});

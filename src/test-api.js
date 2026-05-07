
const axios = require('axios');

async function testApi() {
  try {
    const res = await axios.get('https://dummyjson.com/products/1');
    console.log('Product 1:', res.data.title);
    const res2 = await axios.get('https://dummyjson.com/users/1');
    console.log('User 1:', res2.data.firstName);
  } catch (err) {
    console.error('API Error:', err.message);
  }
}

testApi();

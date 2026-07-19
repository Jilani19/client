const axios = require('axios');
async function test() {
  const response = await axios.get('http://localhost:5000/api/v1/companies');
  const compRes = response.data;
  console.log("compRes.data isArray:", Array.isArray(compRes.data));
  console.log("compRes.data.length:", compRes.data ? compRes.data.length : 'undefined');
  
  // Simulate page.tsx logic
  const companies = compRes.data || [];
  console.log("companies.length > 0:", companies.length > 0);
}
test();

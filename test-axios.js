const axios = require('axios');
const api = axios.create({ baseURL: 'http://localhost:5000/api/v1' });
async function test() {
  const response = await api.get('/companies', { params: { page: 1, limit: 12 } });
  const compRes = response.data;
  console.log('Keys of compRes:', Object.keys(compRes));
  console.log('Is compRes.data an array?', Array.isArray(compRes.data));
  console.log('Length of compRes.data:', compRes.data?.length);
}
test();

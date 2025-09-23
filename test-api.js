// Simple test script to check if JSON server is running
const BASE_URL = 'http://localhost:3001/api';

async function testAPI() {
  try {
    console.log('Testing JSON Server API...');
    
    // Test GET /cards
    console.log('Testing GET /cards...');
    const response = await fetch(`${BASE_URL}/cards`);
    console.log(`Status: ${response.status}`);
    
    if (response.ok) {
      const data = await response.json();
      console.log('GET /cards successful:', data);
    } else {
      console.log('GET /cards failed:', await response.text());
    }
    
    // Test POST /cards
    console.log('Testing POST /cards...');
    const postResponse = await fetch(`${BASE_URL}/cards`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        holderName: 'Test User',
        number: '1234 5678 9012 3456',
        expiry: '12/25',
        cvv: '123',
        isFrozen: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      })
    });
    
    console.log(`Status: ${postResponse.status}`);
    
    if (postResponse.ok) {
      const data = await postResponse.json();
      console.log('POST /cards successful:', data);
    } else {
      console.log('POST /cards failed:', await postResponse.text());
    }
    
  } catch (error) {
    console.error('API Test failed:', error.message);
    console.log('Make sure JSON server is running: npm run server:dev');
  }
}

testAPI();

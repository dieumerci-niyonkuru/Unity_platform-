// Test if frontend can reach backend
fetch('http://localhost:5001/api/health')
  .then(response => response.json())
  .then(data => console.log('✅ Connection successful:', data))
  .catch(error => console.log('❌ Connection failed:', error.message));
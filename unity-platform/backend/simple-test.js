const express = require('express');
const app = express();
const PORT = 5001;

app.use(express.json());

// Add CORS
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', '*');
  res.header('Access-Control-Allow-Methods', '*');
  next();
});

// Test routes
app.get('/', (req, res) => {
  res.json({ message: 'Server is WORKING!', time: new Date() });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', server: 'Simple Server' });
});

app.get('/api/jobs', (req, res) => {
  res.json({
    success: true,
    data: [
      { id: 1, title: 'Test Job', company: 'Test Co' }
    ]
  });
});

app.listen(PORT, () => {
  console.log(`✅ SIMPLE SERVER running on http://localhost:${PORT}`);
});
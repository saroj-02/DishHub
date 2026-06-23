#!/usr/bin/env node

import http from 'http';

// Read arguments
const args = process.argv.slice(2);
const dishId = args[0];

if (!dishId) {
  console.log('\n❌ Error: Please specify a dish ID.');
  console.log('Usage: npm run toggle-dish <dishId>\n');
  process.exit(1);
}

const options = {
  hostname: 'localhost',
  port: 5001,
  path: `/api/admin/dishes/${dishId}/toggle`,
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  }
};

console.log(`📡 Simulating direct backend status toggle for dishId: "${dishId}"...`);

const req = http.request(options, (res) => {
  let data = '';
  
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    if (res.statusCode === 200) {
      const parsed = JSON.parse(data);
      console.log(`✅ Success! Dish "${parsed.dishName}" is now ${parsed.isPublished ? 'Published' : 'Unpublished'}.`);
      console.log('📢 Real-time update event broadcasted to dashboard.');
    } else {
      try {
        const error = JSON.parse(data);
        console.error(`❌ Server Error (${res.statusCode}):`, error.error || data);
      } catch {
        console.error(`❌ Server Error (${res.statusCode}):`, data);
      }
      process.exit(1);
    }
  });
});

req.on('error', (err) => {
  console.error('❌ Connection error to backend server:', err.message);
  console.log('💡 Ensure the backend server is running on http://localhost:5001 (run "npm run dev")');
  process.exit(1);
});

req.end();

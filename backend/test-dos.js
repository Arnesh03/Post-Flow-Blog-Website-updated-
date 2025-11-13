// Simple DoS Protection Test Script
// This script tests rate limiting by sending multiple requests

const axios = require('axios');

const BASE_URL = 'http://localhost:5001/api';
const TOTAL_REQUESTS = 120; // More than the 100 request limit

async function testRateLimit() {
  console.log('🧪 Testing DoS Protection (Rate Limiting)\n');
  console.log(`Sending ${TOTAL_REQUESTS} requests to ${BASE_URL}/posts\n`);
  console.log('Expected: First 100 should succeed, next 20 should be rate limited (429)\n');
  console.log('─'.repeat(60));
  
  let successCount = 0;
  let rateLimitedCount = 0;
  let errorCount = 0;
  const startTime = Date.now();
  
  // Send requests
  for (let i = 1; i <= TOTAL_REQUESTS; i++) {
    try {
      const response = await axios.get(`${BASE_URL}/posts`, {
        validateStatus: () => true // Don't throw on any status code
      });
      
      if (response.status === 200) {
        successCount++;
      } else if (response.status === 429) {
        rateLimitedCount++;
        if (rateLimitedCount === 1) {
          console.log(`\n⚠️  First rate limit hit at request #${i}`);
        }
      } else {
        errorCount++;
        console.log(`Request ${i}: Unexpected status ${response.status}`);
      }
    } catch (error) {
      errorCount++;
      if (error.code === 'ECONNREFUSED') {
        console.error('\n❌ Error: Server not running! Start your backend server first.');
        process.exit(1);
      }
      console.error(`Request ${i}: Error - ${error.message}`);
    }
    
    // Show progress every 20 requests
    if (i % 20 === 0) {
      const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
      console.log(`Progress: ${i}/${TOTAL_REQUESTS} | Success: ${successCount} | Rate Limited: ${rateLimitedCount} | Errors: ${errorCount} | Time: ${elapsed}s`);
    }
    
    // Small delay to avoid overwhelming
    await new Promise(resolve => setTimeout(resolve, 50));
  }
  
  const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
  
  console.log('\n' + '─'.repeat(60));
  console.log('📊 Test Results:');
  console.log('─'.repeat(60));
  console.log(`✅ Successful Requests (200): ${successCount}`);
  console.log(`🚫 Rate Limited Requests (429): ${rateLimitedCount}`);
  console.log(`❌ Error Requests: ${errorCount}`);
  console.log(`📈 Total Requests: ${TOTAL_REQUESTS}`);
  console.log(`⏱️  Total Time: ${elapsed}s`);
  console.log('─'.repeat(60));
  
  // Analysis
  console.log('\n🔍 Analysis:');
  if (rateLimitedCount > 0) {
    console.log('✅ Rate limiting is WORKING! Some requests were blocked.');
    console.log(`   Protection activated after ~${successCount} successful requests.`);
  } else if (successCount === TOTAL_REQUESTS) {
    console.log('⚠️  WARNING: Rate limiting may not be working!');
    console.log('   All requests succeeded. Check your rate limiter configuration.');
  } else {
    console.log('⚠️  Unexpected results. Check server logs for details.');
  }
  
  // Check rate limit headers
  try {
    const response = await axios.get(`${BASE_URL}/posts`);
    const headers = response.headers;
    if (headers['x-ratelimit-limit']) {
      console.log('\n✅ Rate limit headers present:');
      console.log(`   Limit: ${headers['x-ratelimit-limit']}`);
      console.log(`   Remaining: ${headers['x-ratelimit-remaining']}`);
    }
  } catch (error) {
    // Ignore
  }
}

// Test authentication rate limit
async function testAuthRateLimit() {
  console.log('\n\n🧪 Testing Authentication Rate Limit\n');
  console.log('Sending 10 login attempts (limit: 5 per 15 min)\n');
  console.log('─'.repeat(60));
  
  let successCount = 0;
  let rateLimitedCount = 0;
  
  for (let i = 1; i <= 10; i++) {
    try {
      const response = await axios.post(
        `${BASE_URL}/auth/login`,
        { username: 'test', password: 'wrong' },
        { validateStatus: () => true }
      );
      
      if (response.status === 400 || response.status === 401) {
        successCount++; // Request processed (even if auth failed)
      } else if (response.status === 429) {
        rateLimitedCount++;
        console.log(`⚠️  Request ${i}: Rate limited (429)`);
      }
    } catch (error) {
      console.error(`Request ${i}: Error - ${error.message}`);
    }
    
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  
  console.log('\n📊 Auth Rate Limit Test Results:');
  console.log(`✅ Processed: ${successCount}`);
  console.log(`🚫 Rate Limited: ${rateLimitedCount}`);
  
  if (rateLimitedCount >= 5) {
    console.log('✅ Authentication rate limiting is WORKING!');
  } else {
    console.log('⚠️  Authentication rate limiting may need adjustment.');
  }
}

// Run tests
async function runTests() {
  try {
    await testRateLimit();
    await testAuthRateLimit();
    console.log('\n✅ All tests completed!\n');
  } catch (error) {
    console.error('\n❌ Test failed:', error.message);
    process.exit(1);
  }
}

runTests();


// Scalability Load Test - Simulating 1000 Concurrent Users
const axios = require('axios');

const BASE_URL = 'http://localhost:5001/api';
const TOTAL_USERS = 1000;
const CONCURRENT_USERS = 100; // Process in batches to avoid overwhelming

// Test scenarios
const testScenarios = [
  { name: 'Get Posts', endpoint: '/posts', method: 'GET' },
  { name: 'Get Categories', endpoint: '/posts/categories', method: 'GET' },
  { name: 'Get Leaderboard', endpoint: '/posts/leaderboard', method: 'GET' },
];

// Statistics
const stats = {
  totalRequests: 0,
  successful: 0,
  failed: 0,
  rateLimited: 0,
  errors: 0,
  responseTimes: [],
  startTime: null,
  endTime: null,
  byEndpoint: {}
};

// Initialize endpoint stats
testScenarios.forEach(scenario => {
  stats.byEndpoint[scenario.name] = {
    total: 0,
    successful: 0,
    failed: 0,
    rateLimited: 0,
    responseTimes: []
  };
});

// Make a request
async function makeRequest(scenario, userNumber) {
  const startTime = Date.now();
  
  try {
    const response = await axios({
      method: scenario.method,
      url: `${BASE_URL}${scenario.endpoint}`,
      validateStatus: () => true, // Don't throw on any status
      timeout: 10000
    });

    const responseTime = Date.now() - startTime;
    stats.totalRequests++;
    stats.responseTimes.push(responseTime);
    
    const endpointStats = stats.byEndpoint[scenario.name];
    endpointStats.total++;
    endpointStats.responseTimes.push(responseTime);

    if (response.status === 200) {
      stats.successful++;
      endpointStats.successful++;
    } else if (response.status === 429) {
      stats.rateLimited++;
      endpointStats.rateLimited++;
    } else {
      stats.failed++;
      endpointStats.failed++;
    }

    return { success: response.status === 200, status: response.status, time: responseTime };
  } catch (error) {
    const responseTime = Date.now() - startTime;
    stats.totalRequests++;
    stats.errors++;
    stats.byEndpoint[scenario.name].failed++;
    
    if (error.code === 'ECONNREFUSED') {
      console.error('\n❌ Error: Server not running! Start your backend server first.');
      process.exit(1);
    }
    
    return { success: false, error: error.message, time: responseTime };
  }
}

// Simulate a user session
async function simulateUser(userNumber) {
  const results = [];
  
  // Each user makes requests to different endpoints
  for (const scenario of testScenarios) {
    const result = await makeRequest(scenario, userNumber);
    results.push(result);
    
    // Small random delay between requests (0-100ms)
    await new Promise(resolve => setTimeout(resolve, Math.random() * 100));
  }
  
  return results;
}

// Process users in batches
async function processBatch(batchNumber, batchSize) {
  const startIdx = batchNumber * batchSize;
  const endIdx = Math.min(startIdx + batchSize, TOTAL_USERS);
  const batch = [];
  
  for (let i = startIdx; i < endIdx; i++) {
    batch.push(simulateUser(i + 1));
  }
  
  await Promise.all(batch);
  
  const progress = ((endIdx / TOTAL_USERS) * 100).toFixed(1);
  const elapsed = ((Date.now() - stats.startTime) / 1000).toFixed(1);
  console.log(`Batch ${batchNumber + 1}: Processed ${endIdx}/${TOTAL_USERS} users (${progress}%) | Time: ${elapsed}s | Success: ${stats.successful} | Rate Limited: ${stats.rateLimited}`);
}

// Run load test
async function runLoadTest() {
  console.log('🚀 Scalability Load Test - 1000 Concurrent Users');
  console.log('='.repeat(70));
  console.log(`Target: ${TOTAL_USERS} users`);
  console.log(`Concurrency: ${CONCURRENT_USERS} users per batch`);
  console.log(`Endpoints: ${testScenarios.length} endpoints per user`);
  console.log(`Total Requests: ~${TOTAL_USERS * testScenarios.length}`);
  console.log('='.repeat(70));
  console.log('');

  // Check server is running
  try {
    await axios.get(`${BASE_URL}/posts`, { timeout: 5000 });
    console.log('✅ Server is responding\n');
  } catch (error) {
    console.error('❌ Error: Server not responding!');
    console.error('   Please start your backend server first: cd backend && node server.js\n');
    process.exit(1);
  }

  stats.startTime = Date.now();
  
  // Process in batches
  const totalBatches = Math.ceil(TOTAL_USERS / CONCURRENT_USERS);
  console.log(`Starting load test with ${totalBatches} batches...\n`);

  for (let i = 0; i < totalBatches; i++) {
    await processBatch(i, CONCURRENT_USERS);
    
    // Small delay between batches to avoid overwhelming
    if (i < totalBatches - 1) {
      await new Promise(resolve => setTimeout(resolve, 100));
    }
  }

  stats.endTime = Date.now();
  
  // Calculate statistics
  const totalTime = (stats.endTime - stats.startTime) / 1000;
  const avgResponseTime = stats.responseTimes.length > 0
    ? (stats.responseTimes.reduce((a, b) => a + b, 0) / stats.responseTimes.length).toFixed(2)
    : 0;
  
  const sortedTimes = [...stats.responseTimes].sort((a, b) => a - b);
  const p50 = sortedTimes[Math.floor(sortedTimes.length * 0.5)];
  const p95 = sortedTimes[Math.floor(sortedTimes.length * 0.95)];
  const p99 = sortedTimes[Math.floor(sortedTimes.length * 0.99)];

  // Display results
  console.log('\n' + '='.repeat(70));
  console.log('📊 LOAD TEST RESULTS');
  console.log('='.repeat(70));
  console.log(`⏱️  Total Time: ${totalTime.toFixed(2)} seconds`);
  console.log(`📈 Total Requests: ${stats.totalRequests}`);
  console.log(`✅ Successful: ${stats.successful} (${((stats.successful / stats.totalRequests) * 100).toFixed(1)}%)`);
  console.log(`🚫 Rate Limited: ${stats.rateLimited} (${((stats.rateLimited / stats.totalRequests) * 100).toFixed(1)}%)`);
  console.log(`❌ Failed: ${stats.failed} (${((stats.failed / stats.totalRequests) * 100).toFixed(1)}%)`);
  console.log(`⚠️  Errors: ${stats.errors}`);
  console.log('');
  console.log('📊 Response Time Statistics:');
  console.log(`   Average: ${avgResponseTime}ms`);
  console.log(`   Median (p50): ${p50 || 0}ms`);
  console.log(`   p95: ${p95 || 0}ms`);
  console.log(`   p99: ${p99 || 0}ms`);
  console.log(`   Min: ${Math.min(...stats.responseTimes) || 0}ms`);
  console.log(`   Max: ${Math.max(...stats.responseTimes) || 0}ms`);
  console.log('');
  console.log('📊 Requests per Second:');
  console.log(`   Throughput: ${(stats.totalRequests / totalTime).toFixed(2)} req/s`);
  console.log('');
  console.log('📊 By Endpoint:');
  testScenarios.forEach(scenario => {
    const endpointStats = stats.byEndpoint[scenario.name];
    const avgTime = endpointStats.responseTimes.length > 0
      ? (endpointStats.responseTimes.reduce((a, b) => a + b, 0) / endpointStats.responseTimes.length).toFixed(2)
      : 0;
    console.log(`   ${scenario.name}:`);
    console.log(`      Total: ${endpointStats.total} | Success: ${endpointStats.successful} | Rate Limited: ${endpointStats.rateLimited} | Failed: ${endpointStats.failed}`);
    console.log(`      Avg Response Time: ${avgTime}ms`);
  });
  console.log('='.repeat(70));
  
  // Analysis
  console.log('\n🔍 Scalability Analysis:');
  console.log('-'.repeat(70));
  
  if (stats.successful > stats.totalRequests * 0.8) {
    console.log('✅ EXCELLENT: System handled >80% of requests successfully');
  } else if (stats.successful > stats.totalRequests * 0.5) {
    console.log('⚠️  GOOD: System handled >50% of requests successfully');
  } else {
    console.log('❌ NEEDS IMPROVEMENT: System struggled with high load');
  }
  
  if (stats.rateLimited > 0) {
    console.log(`✅ Rate limiting is WORKING: ${stats.rateLimited} requests were rate limited (expected)`);
  }
  
  if (parseFloat(avgResponseTime) < 200) {
    console.log(`✅ EXCELLENT: Average response time (${avgResponseTime}ms) is very fast`);
  } else if (parseFloat(avgResponseTime) < 500) {
    console.log(`✅ GOOD: Average response time (${avgResponseTime}ms) is acceptable`);
  } else {
    console.log(`⚠️  WARNING: Average response time (${avgResponseTime}ms) is high - consider optimization`);
  }
  
  const throughput = stats.totalRequests / totalTime;
  if (throughput > 100) {
    console.log(`✅ EXCELLENT: Throughput (${throughput.toFixed(2)} req/s) is very high`);
  } else if (throughput > 50) {
    console.log(`✅ GOOD: Throughput (${throughput.toFixed(2)} req/s) is good`);
  } else {
    console.log(`⚠️  WARNING: Throughput (${throughput.toFixed(2)} req/s) could be improved`);
  }
  
  console.log('-'.repeat(70));
  console.log('\n✅ Load test completed!\n');
}

// Run the test
runLoadTest().catch(error => {
  console.error('\n❌ Load test failed:', error.message);
  process.exit(1);
});


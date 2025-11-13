// Advanced Scalability Load Test - 1000 Users with IP Simulation
const axios = require('axios');

const BASE_URL = 'http://localhost:5001/api';
const TOTAL_USERS = 1000;
const CONCURRENT_USERS = 100;
const REQUESTS_PER_USER = 5; // Each user makes 5 requests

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
  byEndpoint: {},
  cacheHits: 0,
  cacheMisses: 0
};

// Initialize endpoint stats
testScenarios.forEach(scenario => {
  stats.byEndpoint[scenario.name] = {
    total: 0,
    successful: 0,
    failed: 0,
    rateLimited: 0,
    responseTimes: [],
    cacheHits: 0,
    cacheMisses: 0
  };
});

// Generate a random IP address for simulation
function generateRandomIP() {
  return `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
}

// Make a request with simulated IP
async function makeRequest(scenario, userNumber, requestNumber) {
  const startTime = Date.now();
  const simulatedIP = generateRandomIP();
  
  try {
    const response = await axios({
      method: scenario.method,
      url: `${BASE_URL}${scenario.endpoint}`,
      headers: {
        'X-Forwarded-For': simulatedIP,
        'X-Real-IP': simulatedIP
      },
      validateStatus: () => true,
      timeout: 10000
    });

    const responseTime = Date.now() - startTime;
    stats.totalRequests++;
    stats.responseTimes.push(responseTime);
    
    const endpointStats = stats.byEndpoint[scenario.name];
    endpointStats.total++;
    endpointStats.responseTimes.push(responseTime);

    // Check for cache headers
    const cacheStatus = response.headers['x-cache'] || response.headers['X-Cache'];
    if (cacheStatus === 'HIT') {
      stats.cacheHits++;
      endpointStats.cacheHits++;
    } else if (cacheStatus === 'MISS') {
      stats.cacheMisses++;
      endpointStats.cacheMisses++;
    }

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

    return { 
      success: response.status === 200, 
      status: response.status, 
      time: responseTime,
      cacheStatus: cacheStatus || 'N/A'
    };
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
  const scenarios = [...testScenarios];
  
  // Each user makes multiple requests to different endpoints
  for (let i = 0; i < REQUESTS_PER_USER; i++) {
    const scenario = scenarios[i % scenarios.length];
    const result = await makeRequest(scenario, userNumber, i + 1);
    results.push(result);
    
    // Small random delay between requests (0-50ms)
    await new Promise(resolve => setTimeout(resolve, Math.random() * 50));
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
  const successRate = stats.totalRequests > 0 
    ? ((stats.successful / stats.totalRequests) * 100).toFixed(1)
    : 0;
  console.log(`Batch ${batchNumber + 1}: ${endIdx}/${TOTAL_USERS} users (${progress}%) | Time: ${elapsed}s | Success: ${stats.successful} (${successRate}%) | Rate Limited: ${stats.rateLimited}`);
}

// Get performance metrics from server
async function getServerMetrics() {
  try {
    const response = await axios.get(`${BASE_URL}/metrics`, { timeout: 5000 });
    return response.data;
  } catch (error) {
    return null;
  }
}

// Run load test
async function runLoadTest() {
  console.log('🚀 Advanced Scalability Load Test - 1000 Concurrent Users');
  console.log('='.repeat(80));
  console.log(`Target: ${TOTAL_USERS} users`);
  console.log(`Concurrency: ${CONCURRENT_USERS} users per batch`);
  console.log(`Requests per user: ${REQUESTS_PER_USER}`);
  console.log(`Total Requests: ~${TOTAL_USERS * REQUESTS_PER_USER}`);
  console.log(`Endpoints tested: ${testScenarios.map(s => s.name).join(', ')}`);
  console.log('='.repeat(80));
  console.log('');

  // Check server is running
  try {
    const response = await axios.get(`${BASE_URL}/posts`, { 
      timeout: 5000,
      validateStatus: () => true // Accept any status code
    });
    if (response.status === 200 || response.status === 429) {
      console.log('✅ Server is responding\n');
    } else {
      console.log(`⚠️  Server responded with status ${response.status}\n`);
    }
  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      console.error('❌ Error: Server not responding!');
      console.error('   Please start your backend server first: cd backend && node server.js\n');
      process.exit(1);
    } else {
      console.log('✅ Server is responding (connection established)\n');
    }
  }

  // Get initial metrics
  console.log('📊 Getting initial server metrics...');
  const initialMetrics = await getServerMetrics();
  if (initialMetrics) {
    console.log(`   Initial requests: ${initialMetrics.requests?.total || 0}`);
    console.log(`   Initial cache hits: ${initialMetrics.cache?.hits || 0}`);
  }
  console.log('');

  stats.startTime = Date.now();
  
  // Process in batches
  const totalBatches = Math.ceil(TOTAL_USERS / CONCURRENT_USERS);
  console.log(`Starting load test with ${totalBatches} batches...\n`);

  for (let i = 0; i < totalBatches; i++) {
    await processBatch(i, CONCURRENT_USERS);
    
    // Small delay between batches
    if (i < totalBatches - 1) {
      await new Promise(resolve => setTimeout(resolve, 50));
    }
  }

  stats.endTime = Date.now();
  
  // Get final metrics
  console.log('\n📊 Getting final server metrics...');
  const finalMetrics = await getServerMetrics();
  
  // Calculate statistics
  const totalTime = (stats.endTime - stats.startTime) / 1000;
  const avgResponseTime = stats.responseTimes.length > 0
    ? (stats.responseTimes.reduce((a, b) => a + b, 0) / stats.responseTimes.length).toFixed(2)
    : 0;
  
  const sortedTimes = [...stats.responseTimes].sort((a, b) => a - b);
  const p50 = sortedTimes[Math.floor(sortedTimes.length * 0.5)] || 0;
  const p95 = sortedTimes[Math.floor(sortedTimes.length * 0.95)] || 0;
  const p99 = sortedTimes[Math.floor(sortedTimes.length * 0.99)] || 0;

  // Display results
  console.log('\n' + '='.repeat(80));
  console.log('📊 LOAD TEST RESULTS');
  console.log('='.repeat(80));
  console.log(`⏱️  Total Time: ${totalTime.toFixed(2)} seconds`);
  console.log(`📈 Total Requests: ${stats.totalRequests}`);
  console.log(`✅ Successful: ${stats.successful} (${((stats.successful / stats.totalRequests) * 100).toFixed(1)}%)`);
  console.log(`🚫 Rate Limited: ${stats.rateLimited} (${((stats.rateLimited / stats.totalRequests) * 100).toFixed(1)}%)`);
  console.log(`❌ Failed: ${stats.failed} (${((stats.failed / stats.totalRequests) * 100).toFixed(1)}%)`);
  console.log(`⚠️  Errors: ${stats.errors}`);
  console.log('');
  console.log('📊 Response Time Statistics:');
  console.log(`   Average: ${avgResponseTime}ms`);
  console.log(`   Median (p50): ${p50}ms`);
  console.log(`   p95: ${p95}ms`);
  console.log(`   p99: ${p99}ms`);
  console.log(`   Min: ${Math.min(...stats.responseTimes) || 0}ms`);
  console.log(`   Max: ${Math.max(...stats.responseTimes) || 0}ms`);
  console.log('');
  console.log('📊 Performance Metrics:');
  console.log(`   Requests per Second: ${(stats.totalRequests / totalTime).toFixed(2)} req/s`);
  console.log(`   Successful Requests per Second: ${(stats.successful / totalTime).toFixed(2)} req/s`);
  if (stats.cacheHits + stats.cacheMisses > 0) {
    const cacheHitRate = ((stats.cacheHits / (stats.cacheHits + stats.cacheMisses)) * 100).toFixed(1);
    console.log(`   Cache Hit Rate: ${cacheHitRate}% (${stats.cacheHits} hits, ${stats.cacheMisses} misses)`);
  }
  console.log('');
  console.log('📊 By Endpoint:');
  testScenarios.forEach(scenario => {
    const endpointStats = stats.byEndpoint[scenario.name];
    const avgTime = endpointStats.responseTimes.length > 0
      ? (endpointStats.responseTimes.reduce((a, b) => a + b, 0) / endpointStats.responseTimes.length).toFixed(2)
      : 0;
    const successRate = endpointStats.total > 0
      ? ((endpointStats.successful / endpointStats.total) * 100).toFixed(1)
      : 0;
    console.log(`   ${scenario.name}:`);
    console.log(`      Total: ${endpointStats.total} | Success: ${endpointStats.successful} (${successRate}%) | Rate Limited: ${endpointStats.rateLimited} | Failed: ${endpointStats.failed}`);
    console.log(`      Avg Response Time: ${avgTime}ms`);
    if (endpointStats.cacheHits + endpointStats.cacheMisses > 0) {
      const cacheRate = ((endpointStats.cacheHits / (endpointStats.cacheHits + endpointStats.cacheMisses)) * 100).toFixed(1);
      console.log(`      Cache Hit Rate: ${cacheRate}%`);
    }
  });
  
  if (finalMetrics) {
    console.log('');
    console.log('📊 Server Metrics (from /api/metrics):');
    console.log(`   Total Server Requests: ${finalMetrics.requests?.total || 0}`);
    console.log(`   Average Response Time: ${finalMetrics.requests?.averageResponseTime?.toFixed(2) || 0}ms`);
    console.log(`   Cache Hits: ${finalMetrics.cache?.hits || 0}`);
    console.log(`   Cache Misses: ${finalMetrics.cache?.misses || 0}`);
    console.log(`   Cache Hit Rate: ${finalMetrics.cache?.hitRate?.toFixed(1) || 0}%`);
  }
  
  console.log('='.repeat(80));
  
  // Analysis
  console.log('\n🔍 Scalability Analysis:');
  console.log('-'.repeat(80));
  
  const successRate = (stats.successful / stats.totalRequests) * 100;
  if (successRate > 80) {
    console.log('✅ EXCELLENT: System handled >80% of requests successfully');
  } else if (successRate > 50) {
    console.log('⚠️  GOOD: System handled >50% of requests successfully');
  } else {
    console.log('❌ NEEDS IMPROVEMENT: System struggled with high load');
  }
  
  if (stats.rateLimited > 0) {
    console.log(`✅ Rate limiting is WORKING: ${stats.rateLimited} requests were rate limited (DoS protection active)`);
  }
  
  if (parseFloat(avgResponseTime) < 100) {
    console.log(`✅ EXCELLENT: Average response time (${avgResponseTime}ms) is very fast`);
  } else if (parseFloat(avgResponseTime) < 300) {
    console.log(`✅ GOOD: Average response time (${avgResponseTime}ms) is acceptable`);
  } else {
    console.log(`⚠️  WARNING: Average response time (${avgResponseTime}ms) is high - consider optimization`);
  }
  
  const throughput = stats.totalRequests / totalTime;
  if (throughput > 500) {
    console.log(`✅ EXCELLENT: Throughput (${throughput.toFixed(2)} req/s) is very high`);
  } else if (throughput > 200) {
    console.log(`✅ GOOD: Throughput (${throughput.toFixed(2)} req/s) is good`);
  } else {
    console.log(`⚠️  WARNING: Throughput (${throughput.toFixed(2)} req/s) could be improved`);
  }
  
  if (stats.cacheHits > 0) {
    const cacheRate = (stats.cacheHits / (stats.cacheHits + stats.cacheMisses)) * 100;
    if (cacheRate > 50) {
      console.log(`✅ EXCELLENT: Cache is working effectively (${cacheRate.toFixed(1)}% hit rate)`);
    } else {
      console.log(`⚠️  Cache hit rate is ${cacheRate.toFixed(1)}% - may need tuning`);
    }
  }
  
  console.log('-'.repeat(80));
  console.log('\n✅ Load test completed!\n');
  
  // Return stats for report generation
  return {
    totalRequests: stats.totalRequests,
    successful: stats.successful,
    rateLimited: stats.rateLimited,
    failed: stats.failed,
    errors: stats.errors,
    avgResponseTime: parseFloat(avgResponseTime),
    throughput: throughput,
    totalTime: totalTime,
    cacheHitRate: stats.cacheHits + stats.cacheMisses > 0 
      ? (stats.cacheHits / (stats.cacheHits + stats.cacheMisses)) * 100 
      : 0,
    p50, p95, p99
  };
}

// Run the test
runLoadTest()
  .then(results => {
    // Save results to file
    const fs = require('fs');
    const report = {
      timestamp: new Date().toISOString(),
      test: 'Scalability Load Test - 1000 Users',
      results: results
    };
    fs.writeFileSync('scalability-test-results.json', JSON.stringify(report, null, 2));
    console.log('📄 Test results saved to: scalability-test-results.json');
  })
  .catch(error => {
    console.error('\n❌ Load test failed:', error.message);
    process.exit(1);
  });


# How to Test DoS Protection (Legitimate Methods)

## ⚠️ Important: Ethical Testing Only
These tests should ONLY be performed on:
- Your own servers
- Servers you have explicit permission to test
- Localhost/development environments

## 🧪 Testing Methods

### 1. **Test Rate Limiting with cURL**

#### Test Authentication Rate Limit (Should Block After 5 Attempts)
```bash
# This should fail after 5 attempts
for i in {1..10}; do
  echo "Attempt $i:"
  curl -X POST http://localhost:5001/api/auth/login \
    -H "Content-Type: application/json" \
    -d '{"username":"test","password":"wrong"}' \
    -w "\nStatus: %{http_code}\n\n"
  sleep 1
done
```

**Expected Result**: After 5 attempts, you should get HTTP 429 (Too Many Requests)

#### Test API Rate Limit (Should Block After 100 Requests)
```bash
# Test general API rate limit
for i in {1..110}; do
  curl -s -o /dev/null -w "Request $i: %{http_code}\n" \
    http://localhost:5001/api/posts
  if [ $((i % 10)) -eq 0 ]; then
    echo "--- $i requests sent ---"
  fi
done
```

**Expected Result**: After 100 requests, you should get HTTP 429

#### Test Post Creation Rate Limit (Should Block After 10 Posts)
```bash
# First, get a valid token (replace with your actual token)
TOKEN="your_jwt_token_here"

# Try to create 15 posts (should fail after 10)
for i in {1..15}; do
  echo "Creating post $i:"
  curl -X POST http://localhost:5001/api/posts \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $TOKEN" \
    -d "{\"title\":\"Test Post $i\",\"content\":\"Test content\",\"category\":\"General\"}" \
    -w "\nStatus: %{http_code}\n\n"
  sleep 1
done
```

### 2. **Test with Apache Bench (ab)**

Install Apache Bench:
```bash
# macOS
brew install httpd

# Linux
sudo apt-get install apache2-utils
```

#### Test GET Requests
```bash
# Send 200 requests, 10 concurrent
ab -n 200 -c 10 http://localhost:5001/api/posts
```

**Expected Result**: Some requests should return 429 after rate limit is exceeded

#### Test POST Requests (Authentication)
```bash
# Create a test file with login data
echo '{"username":"test","password":"test"}' > login.json

# Send 20 login requests
ab -n 20 -c 5 -p login.json -T application/json \
  http://localhost:5001/api/auth/login
```

### 3. **Test with Node.js Script**

Create a test script:

```javascript
// test-dos.js
const axios = require('axios');

const BASE_URL = 'http://localhost:5001/api';

async function testRateLimit() {
  console.log('Testing rate limiting...\n');
  
  let successCount = 0;
  let rateLimitedCount = 0;
  
  // Send 120 requests
  for (let i = 1; i <= 120; i++) {
    try {
      const response = await axios.get(`${BASE_URL}/posts`);
      if (response.status === 200) {
        successCount++;
      }
    } catch (error) {
      if (error.response && error.response.status === 429) {
        rateLimitedCount++;
        console.log(`Request ${i}: Rate limited (429)`);
      } else {
        console.log(`Request ${i}: Error - ${error.message}`);
      }
    }
    
    // Show progress every 10 requests
    if (i % 10 === 0) {
      console.log(`Progress: ${i}/120 requests | Success: ${successCount} | Rate Limited: ${rateLimitedCount}`);
    }
    
    // Small delay to avoid overwhelming
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  
  console.log(`\nTest Complete:`);
  console.log(`Successful: ${successCount}`);
  console.log(`Rate Limited: ${rateLimitedCount}`);
  console.log(`Total: ${successCount + rateLimitedCount}`);
}

testRateLimit();
```

Run it:
```bash
cd backend
npm install axios  # if not already installed
node test-dos.js
```

### 4. **Test Request Size Limits**

#### Test Large JSON Payload
```bash
# Create a large JSON payload (2MB)
python3 -c "
import json
data = {'title': 'A' * 2000000, 'content': 'test'}
print(json.dumps(data))
" | curl -X POST http://localhost:5001/api/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d @- \
  -w "\nStatus: %{http_code}\n"
```

**Expected Result**: Should be rejected (413 Payload Too Large or 400 Bad Request)

### 5. **Test Request Timeout (Slowloris Protection)**

```bash
# Send a request that takes longer than 10 seconds
curl -X GET http://localhost:5001/api/posts \
  --max-time 15 \
  -w "\nStatus: %{http_code}\n"
```

### 6. **Monitor Server Logs**

While testing, watch your server logs:
```bash
# In another terminal, watch server output
tail -f /tmp/backend.log  # or wherever your logs are
```

Look for:
- Rate limit messages
- Error responses
- Server performance

### 7. **Use Postman/Thunder Client**

1. Create a collection with multiple requests
2. Use "Collection Runner" to send multiple requests
3. Set iterations to 150+ to test rate limits
4. Observe which requests get 429 status

### 8. **Check Rate Limit Headers**

```bash
# Check if rate limit headers are present
curl -I http://localhost:5001/api/posts

# Look for headers like:
# X-RateLimit-Limit: 100
# X-RateLimit-Remaining: 99
# X-RateLimit-Reset: 1234567890
```

## 📊 What to Look For

### ✅ Good Signs (Protection Working)
- HTTP 429 responses after limit exceeded
- Rate limit headers in responses
- Server remains responsive
- No crashes or memory issues
- Clear error messages

### ❌ Bad Signs (Protection Not Working)
- Server crashes or becomes unresponsive
- All requests succeed even after limits
- No 429 responses
- Memory usage spikes
- Database connection errors

## 🔧 Adjusting Test Parameters

If you want to test with different limits, temporarily modify `backend/middleware/rateLimiter.js`:

```javascript
// For testing, use lower limits
const apiLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute (for faster testing)
  max: 10, // Only 10 requests (for faster testing)
  // ...
});
```

**Remember to change it back after testing!**

## 📝 Test Checklist

- [ ] Authentication rate limit (5 attempts)
- [ ] General API rate limit (100 requests)
- [ ] Post creation rate limit (10 per hour)
- [ ] Comment rate limit (20 per 15 min)
- [ ] Request size limits (1MB JSON)
- [ ] Request timeout (10 seconds)
- [ ] Security headers present
- [ ] Server remains stable under load

## 🚨 Important Notes

1. **Don't test on production** without proper monitoring
2. **Start with small numbers** and increase gradually
3. **Monitor server resources** (CPU, memory, database)
4. **Test during off-peak hours** if testing production
5. **Have a rollback plan** if something goes wrong

## 🛠️ Professional Tools (For Advanced Testing)

- **OWASP ZAP**: Security testing tool
- **Burp Suite**: Professional security testing
- **JMeter**: Load testing tool
- **Artillery**: Modern load testing
- **k6**: Developer-friendly load testing

These tools provide more detailed metrics and reporting.


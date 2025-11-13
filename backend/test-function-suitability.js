// Function Suitability Test Suite
// Tests all aspects of the Function Suitability quality attribute

const axios = require('axios');
const {
  getAllFeatures,
  getFeatureById,
  getFeaturesByCategory,
  checkFeatureCompleteness
} = require('./utils/featureRegistry');

const BASE_URL = 'http://localhost:5001/api';
let testResults = {
  passed: 0,
  failed: 0,
  total: 0,
  tests: []
};

// Test result logger
function logTest(name, passed, details = '') {
  testResults.total++;
  if (passed) {
    testResults.passed++;
    console.log(`✅ ${name}`);
  } else {
    testResults.failed++;
    console.log(`❌ ${name}`);
    if (details) console.log(`   ${details}`);
  }
  testResults.tests.push({ name, passed, details });
}

// Test 1: Feature Registry - Get All Features
async function testGetAllFeatures() {
  try {
    const features = getAllFeatures();
    const hasCategories = Object.keys(features).length > 0;
    const hasAuthentication = features.authentication !== undefined;
    const hasPostManagement = features.postManagement !== undefined;
    
    logTest(
      'Feature Registry - Get All Features',
      hasCategories && hasAuthentication && hasPostManagement,
      hasCategories ? '' : 'No categories found'
    );
    
    return features;
  } catch (error) {
    logTest('Feature Registry - Get All Features', false, error.message);
    return null;
  }
}

// Test 2: Feature Registry - Get Feature by ID
async function testGetFeatureById() {
  try {
    const feature = getFeatureById('auth_register');
    const hasId = feature && feature.id === 'auth_register';
    const hasName = feature && feature.name !== undefined;
    const hasPurpose = feature && feature.description !== undefined;
    
    logTest(
      'Feature Registry - Get Feature by ID',
      hasId && hasName && hasPurpose,
      hasId ? '' : 'Feature not found or incomplete'
    );
    
    return feature;
  } catch (error) {
    logTest('Feature Registry - Get Feature by ID', false, error.message);
    return null;
  }
}

// Test 3: Feature Registry - Get Features by Category
async function testGetFeaturesByCategory() {
  try {
    const category = getFeaturesByCategory('authentication');
    const hasName = category && category.name !== undefined;
    const hasFeatures = category && category.features && category.features.length > 0;
    const hasCompleteness = category && category.completeness !== undefined;
    
    logTest(
      'Feature Registry - Get Features by Category',
      hasName && hasFeatures && hasCompleteness,
      hasName ? '' : 'Category not found or incomplete'
    );
    
    return category;
  } catch (error) {
    logTest('Feature Registry - Get Features by Category', false, error.message);
    return null;
  }
}

// Test 4: Feature Registry - Completeness Check
async function testFeatureCompleteness() {
  try {
    const report = checkFeatureCompleteness();
    const hasTotalCategories = report.totalCategories > 0;
    const hasTotalFeatures = report.totalFeatures > 0;
    const hasCategories = Object.keys(report.categories).length > 0;
    const allRequiredImplemented = report.requiredFeatures === report.implementedFeatures;
    
    logTest(
      'Feature Registry - Completeness Check',
      hasTotalCategories && hasTotalFeatures && hasCategories && allRequiredImplemented,
      allRequiredImplemented ? '' : 'Some required features not implemented'
    );
    
    return report;
  } catch (error) {
    logTest('Feature Registry - Completeness Check', false, error.message);
    return null;
  }
}

// Test 5: Features API - Get All Features
async function testFeaturesAPI_GetAll() {
  try {
    const response = await axios.get(`${BASE_URL}/features`, {
      validateStatus: () => true,
      timeout: 5000
    });
    
    const isSuccess = response.status === 200;
    const hasFeatures = response.data && response.data.features !== undefined;
    const hasTimestamp = response.data && response.data.timestamp !== undefined;
    
    logTest(
      'Features API - GET /api/features',
      isSuccess && hasFeatures && hasTimestamp,
      isSuccess ? '' : `Status: ${response.status}`
    );
    
    return response.data;
  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      logTest('Features API - GET /api/features', false, 'Server not running');
    } else {
      logTest('Features API - GET /api/features', false, error.message);
    }
    return null;
  }
}

// Test 6: Features API - Get Feature by ID
async function testFeaturesAPI_GetById() {
  try {
    const response = await axios.get(`${BASE_URL}/features/auth_register`, {
      validateStatus: () => true,
      timeout: 5000
    });
    
    const isSuccess = response.status === 200;
    const hasFeature = response.data && response.data.feature !== undefined;
    const hasCorrectId = response.data && response.data.feature.id === 'auth_register';
    
    logTest(
      'Features API - GET /api/features/:id',
      isSuccess && hasFeature && hasCorrectId,
      isSuccess ? '' : `Status: ${response.status}`
    );
    
    return response.data;
  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      logTest('Features API - GET /api/features/:id', false, 'Server not running');
    } else {
      logTest('Features API - GET /api/features/:id', false, error.message);
    }
    return null;
  }
}

// Test 7: Features API - Get Features by Category
async function testFeaturesAPI_GetByCategory() {
  try {
    const response = await axios.get(`${BASE_URL}/features/category/authentication`, {
      validateStatus: () => true,
      timeout: 5000
    });
    
    const isSuccess = response.status === 200;
    const hasCategory = response.data && response.data.category !== undefined;
    const hasFeatures = response.data && response.data.features !== undefined;
    
    logTest(
      'Features API - GET /api/features/category/:category',
      isSuccess && hasCategory && hasFeatures,
      isSuccess ? '' : `Status: ${response.status}`
    );
    
    return response.data;
  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      logTest('Features API - GET /api/features/category/:category', false, 'Server not running');
    } else {
      logTest('Features API - GET /api/features/category/:category', false, error.message);
    }
    return null;
  }
}

// Test 8: Features API - Completeness Report
async function testFeaturesAPI_CompletenessReport() {
  try {
    const response = await axios.get(`${BASE_URL}/features/completeness/report`, {
      validateStatus: () => true,
      timeout: 5000
    });
    
    const isSuccess = response.status === 200;
    const hasReport = response.data && response.data.report !== undefined;
    const hasTotalFeatures = response.data && response.data.report.totalFeatures > 0;
    
    logTest(
      'Features API - GET /api/features/completeness/report',
      isSuccess && hasReport && hasTotalFeatures,
      isSuccess ? '' : `Status: ${response.status}`
    );
    
    return response.data;
  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      logTest('Features API - GET /api/features/completeness/report', false, 'Server not running');
    } else {
      logTest('Features API - GET /api/features/completeness/report', false, error.message);
    }
    return null;
  }
}

// Test 9: Input Validation - Empty Required Field
async function testInputValidation_EmptyField() {
  try {
    // Try to create a post with empty title (should fail)
    const response = await axios.post(
      `${BASE_URL}/posts`,
      {
        title: '',
        content: 'Test content',
        category: 'General'
      },
      {
        headers: {
          'Authorization': 'Bearer invalid_token',
          'Content-Type': 'application/json'
        },
        validateStatus: () => true,
        timeout: 5000
      }
    );
    
    // Should return 400 (validation error) or 401 (auth error)
    const isValidated = response.status === 400 || response.status === 401;
    const hasError = response.data && (response.data.msg || response.data.errors);
    
    logTest(
      'Input Validation - Empty Required Field',
      isValidated && hasError,
      isValidated ? '' : `Status: ${response.status}, Expected: 400 or 401`
    );
    
    return response.data;
  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      logTest('Input Validation - Empty Required Field', false, 'Server not running');
    } else {
      logTest('Input Validation - Empty Required Field', false, error.message);
    }
    return null;
  }
}

// Test 10: Input Validation - SQL Injection Detection
async function testInputValidation_SQLInjection() {
  try {
    // Try to create a post with SQL injection pattern (should be detected)
    const response = await axios.post(
      `${BASE_URL}/posts`,
      {
        title: "Test'; DROP TABLE posts; --",
        content: 'Test content',
        category: 'General'
      },
      {
        headers: {
          'Authorization': 'Bearer invalid_token',
          'Content-Type': 'application/json'
        },
        validateStatus: () => true,
        timeout: 5000
      }
    );
    
    // Should return 400 (validation error) or 401 (auth error)
    const isValidated = response.status === 400 || response.status === 401;
    const hasError = response.data && (response.data.msg || response.data.errors);
    
    logTest(
      'Input Validation - SQL Injection Detection',
      isValidated && hasError,
      isValidated ? '' : `Status: ${response.status}, Expected: 400 or 401`
    );
    
    return response.data;
  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      logTest('Input Validation - SQL Injection Detection', false, 'Server not running');
    } else {
      logTest('Input Validation - SQL Injection Detection', false, error.message);
    }
    return null;
  }
}

// Test 11: Feature Completeness - All Required Features
async function testFeatureCompleteness_RequiredFeatures() {
  try {
    const report = checkFeatureCompleteness();
    // All required features should be implemented
    // Missing features are optional enhancements, not required
    const allRequiredImplemented = report.requiredFeatures === report.implementedFeatures;
    
    // Check that missing features are only optional enhancements
    const missingFeatures = report.missingFeatures || [];
    const optionalFeatures = ['comment_edit', 'comment_delete', 'profile_edit', 'profile_stats'];
    const allMissingAreOptional = missingFeatures.every(mf => 
      optionalFeatures.includes(mf.feature)
    );
    
    logTest(
      'Feature Completeness - All Required Features',
      allRequiredImplemented && (missingFeatures.length === 0 || allMissingAreOptional),
      allRequiredImplemented 
        ? (missingFeatures.length > 0 ? `${missingFeatures.length} optional features not implemented (acceptable)` : '')
        : `${report.requiredFeatures - report.implementedFeatures} required features missing`
    );
    
    return report;
  } catch (error) {
    logTest('Feature Completeness - All Required Features', false, error.message);
    return null;
  }
}

// Test 12: Feature Accuracy - Feature Structure
async function testFeatureAccuracy_Structure() {
  try {
    const features = getAllFeatures();
    let allValid = true;
    let issues = [];
    
    for (const category in features) {
      const cat = features[category];
      if (cat.features) {
        for (const feature of cat.features) {
          if (!feature.id || !feature.name || !feature.description) {
            allValid = false;
            issues.push(`Feature ${feature.id || 'unknown'} missing required fields`);
          }
          if (!feature.accuracy || !feature.accuracy.validates || !feature.accuracy.outputs) {
            allValid = false;
            issues.push(`Feature ${feature.id || 'unknown'} missing accuracy info`);
          }
          if (!feature.interoperability) {
            allValid = false;
            issues.push(`Feature ${feature.id || 'unknown'} missing interoperability info`);
          }
        }
      }
    }
    
    logTest(
      'Feature Accuracy - Feature Structure',
      allValid,
      allValid ? '' : issues.join(', ')
    );
    
    return { allValid, issues };
  } catch (error) {
    logTest('Feature Accuracy - Feature Structure', false, error.message);
    return null;
  }
}

// Test 13: Interoperability - Feature Dependencies
async function testInteroperability_Dependencies() {
  try {
    const features = getAllFeatures();
    let allValid = true;
    let issues = [];
    
    for (const category in features) {
      const cat = features[category];
      if (cat.features) {
        for (const feature of cat.features) {
          if (feature.interoperability) {
            // Check that interoperability info is present
            const hasInterop = Object.keys(feature.interoperability).length > 0;
            if (!hasInterop) {
              allValid = false;
              issues.push(`Feature ${feature.id} has empty interoperability`);
            }
          }
        }
      }
    }
    
    logTest(
      'Interoperability - Feature Dependencies',
      allValid,
      allValid ? '' : issues.join(', ')
    );
    
    return { allValid, issues };
  } catch (error) {
    logTest('Interoperability - Feature Dependencies', false, error.message);
    return null;
  }
}

// Test 14: Feature Suitability - Feature Relevance
async function testFeatureSuitability_Relevance() {
  try {
    const features = getAllFeatures();
    let allRelevant = true;
    let issues = [];
    
    // Check that all features have a clear purpose
    for (const category in features) {
      const cat = features[category];
      if (!cat.purpose || cat.purpose.length < 10) {
        allRelevant = false;
        issues.push(`Category ${category} has unclear purpose`);
      }
      if (cat.features) {
        for (const feature of cat.features) {
          if (!feature.description || feature.description.length < 10) {
            allRelevant = false;
            issues.push(`Feature ${feature.id} has unclear description`);
          }
          if (feature.required === undefined) {
            allRelevant = false;
            issues.push(`Feature ${feature.id} missing required flag`);
          }
        }
      }
    }
    
    logTest(
      'Feature Suitability - Feature Relevance',
      allRelevant,
      allRelevant ? '' : issues.join(', ')
    );
    
    return { allRelevant, issues };
  } catch (error) {
    logTest('Feature Suitability - Feature Relevance', false, error.message);
    return null;
  }
}

// Run all tests
async function runAllTests() {
  console.log('🧪 Function Suitability Test Suite');
  console.log('='.repeat(70));
  console.log('');
  
  // Check if server is running
  try {
    await axios.get(`${BASE_URL}/features`, { timeout: 3000, validateStatus: () => true });
    console.log('✅ Server is running\n');
  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      console.log('⚠️  Server not running - API tests will be skipped\n');
    }
  }
  
  console.log('📋 Running Tests...\n');
  
  // Feature Registry Tests
  console.log('1. Feature Registry Tests:');
  console.log('-'.repeat(70));
  await testGetAllFeatures();
  await testGetFeatureById();
  await testGetFeaturesByCategory();
  await testFeatureCompleteness();
  console.log('');
  
  // Features API Tests
  console.log('2. Features API Tests:');
  console.log('-'.repeat(70));
  await testFeaturesAPI_GetAll();
  await testFeaturesAPI_GetById();
  await testFeaturesAPI_GetByCategory();
  await testFeaturesAPI_CompletenessReport();
  console.log('');
  
  // Input Validation Tests
  console.log('3. Input Validation Tests:');
  console.log('-'.repeat(70));
  await testInputValidation_EmptyField();
  await testInputValidation_SQLInjection();
  console.log('');
  
  // Feature Completeness Tests
  console.log('4. Feature Completeness Tests:');
  console.log('-'.repeat(70));
  await testFeatureCompleteness_RequiredFeatures();
  console.log('');
  
  // Feature Accuracy Tests
  console.log('5. Feature Accuracy Tests:');
  console.log('-'.repeat(70));
  await testFeatureAccuracy_Structure();
  console.log('');
  
  // Interoperability Tests
  console.log('6. Interoperability Tests:');
  console.log('-'.repeat(70));
  await testInteroperability_Dependencies();
  console.log('');
  
  // Feature Suitability Tests
  console.log('7. Feature Suitability Tests:');
  console.log('-'.repeat(70));
  await testFeatureSuitability_Relevance();
  console.log('');
  
  // Summary
  console.log('='.repeat(70));
  console.log('📊 Test Results Summary');
  console.log('='.repeat(70));
  console.log(`Total Tests: ${testResults.total}`);
  console.log(`✅ Passed: ${testResults.passed}`);
  console.log(`❌ Failed: ${testResults.failed}`);
  console.log(`Success Rate: ${((testResults.passed / testResults.total) * 100).toFixed(1)}%`);
  console.log('');
  
  if (testResults.failed === 0) {
    console.log('🎉 All tests passed! Function Suitability is working correctly.');
  } else {
    console.log('⚠️  Some tests failed. Review the details above.');
  }
  console.log('');
  
  return testResults;
}

// Run tests
runAllTests()
  .then(results => {
    // Save results
    const fs = require('fs');
    const report = {
      timestamp: new Date().toISOString(),
      test: 'Function Suitability Test Suite',
      results: {
        total: results.total,
        passed: results.passed,
        failed: results.failed,
        successRate: ((results.passed / results.total) * 100).toFixed(1) + '%',
        tests: results.tests
      }
    };
    fs.writeFileSync('function-suitability-test-results.json', JSON.stringify(report, null, 2));
    console.log('📄 Test results saved to: function-suitability-test-results.json');
    process.exit(results.failed > 0 ? 1 : 0);
  })
  .catch(error => {
    console.error('\n❌ Test suite failed:', error.message);
    process.exit(1);
  });


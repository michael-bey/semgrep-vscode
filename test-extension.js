#!/usr/bin/env node

/**
 * Test script to verify the Semgrep VSCode extension custom domain functionality
 * This script can be run to verify the extension package contains all expected changes
 */

const fs = require('fs');
const path = require('path');

console.log('🧪 Testing Semgrep VSCode Extension Custom Domain Implementation\n');

// Test 1: Verify package.json contains custom domain configuration
function testPackageJson() {
  console.log('📦 Test 1: Checking package.json configuration...');
  
  try {
    const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
    
    // Check if custom domain setting exists
    const customDomainConfig = packageJson.contributes?.configuration?.properties?.['semgrep.customDomain'];
    
    if (!customDomainConfig) {
      console.log('❌ Custom domain configuration not found in package.json');
      return false;
    }
    
    // Verify configuration properties
    const expectedProps = {
      type: 'string',
      default: '',
      pattern: '^$|^[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?\\.semgrep\\.dev$'
    };
    
    let allPropsValid = true;
    for (const [key, expectedValue] of Object.entries(expectedProps)) {
      if (customDomainConfig[key] !== expectedValue) {
        console.log(`❌ Property ${key} mismatch. Expected: ${expectedValue}, Got: ${customDomainConfig[key]}`);
        allPropsValid = false;
      }
    }
    
    // Check if configure domain command exists
    const commands = packageJson.contributes?.commands || [];
    const configureDomainCommand = commands.find(cmd => cmd.command === 'semgrep.configureDomain');
    
    if (!configureDomainCommand) {
      console.log('❌ Configure domain command not found in package.json');
      return false;
    }
    
    if (allPropsValid) {
      console.log('✅ package.json configuration is correct');
      return true;
    }
    
  } catch (error) {
    console.log(`❌ Error reading package.json: ${error.message}`);
    return false;
  }
  
  return false;
}

// Test 2: Verify built extension files contain expected code
function testBuiltFiles() {
  console.log('\n🔨 Test 2: Checking built extension files...');
  
  const filesToCheck = [
    { path: 'out/main.js', contains: ['customDomain', 'configureDomain'] },
  ];
  
  let allFilesValid = true;
  
  for (const file of filesToCheck) {
    try {
      if (!fs.existsSync(file.path)) {
        console.log(`❌ Built file not found: ${file.path}`);
        allFilesValid = false;
        continue;
      }
      
      const content = fs.readFileSync(file.path, 'utf8');
      
      for (const searchTerm of file.contains) {
        if (!content.includes(searchTerm)) {
          console.log(`❌ ${file.path} does not contain expected term: ${searchTerm}`);
          allFilesValid = false;
        }
      }
      
      if (allFilesValid) {
        console.log(`✅ ${file.path} contains expected code`);
      }
      
    } catch (error) {
      console.log(`❌ Error checking ${file.path}: ${error.message}`);
      allFilesValid = false;
    }
  }
  
  return allFilesValid;
}

// Test 3: Verify VSIX package exists
function testVsixPackage() {
  console.log('\n📦 Test 3: Checking VSIX package...');
  
  const vsixFiles = fs.readdirSync('.').filter(file => file.endsWith('.vsix'));
  
  if (vsixFiles.length === 0) {
    console.log('❌ No VSIX package found');
    return false;
  }
  
  const vsixFile = vsixFiles[0];
  const stats = fs.statSync(vsixFile);
  
  console.log(`✅ VSIX package found: ${vsixFile} (${(stats.size / 1024 / 1024).toFixed(2)} MB)`);
  return true;
}

// Test 4: Verify domain validation pattern
function testDomainValidation() {
  console.log('\n🔍 Test 4: Testing domain validation pattern...');
  
  const pattern = /^$|^[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?\.semgrep\.dev$/;
  
  const testCases = [
    { domain: '', expected: true, description: 'Empty string (default)' },
    { domain: 'tidalresistance.semgrep.dev', expected: true, description: 'Valid enterprise domain' },
    { domain: 'my-company.semgrep.dev', expected: true, description: 'Valid domain with hyphen' },
    { domain: 'a.semgrep.dev', expected: true, description: 'Single character subdomain' },
    { domain: 'semgrep.dev', expected: false, description: 'Base domain (should be invalid)' },
    { domain: 'invalid.com', expected: false, description: 'Wrong domain' },
    { domain: '-invalid.semgrep.dev', expected: false, description: 'Starting with hyphen' },
    { domain: 'invalid-.semgrep.dev', expected: false, description: 'Ending with hyphen' },
  ];
  
  let allTestsPassed = true;
  
  for (const testCase of testCases) {
    const result = pattern.test(testCase.domain);
    const passed = result === testCase.expected;
    
    if (passed) {
      console.log(`✅ ${testCase.description}: "${testCase.domain}"`);
    } else {
      console.log(`❌ ${testCase.description}: "${testCase.domain}" -> ${result} (expected: ${testCase.expected})`);
      allTestsPassed = false;
    }
  }
  
  return allTestsPassed;
}

// Run all tests
function runAllTests() {
  console.log('Starting comprehensive extension tests...\n');
  
  const tests = [
    { name: 'Package.json Configuration', fn: testPackageJson },
    { name: 'Built Files', fn: testBuiltFiles },
    { name: 'VSIX Package', fn: testVsixPackage },
    { name: 'Domain Validation', fn: testDomainValidation },
  ];
  
  let passedTests = 0;
  
  for (const test of tests) {
    if (test.fn()) {
      passedTests++;
    }
  }
  
  console.log(`\n📊 Test Results: ${passedTests}/${tests.length} tests passed`);
  
  if (passedTests === tests.length) {
    console.log('🎉 All tests passed! The extension is ready for testing.');
    console.log('\n📋 Next steps:');
    console.log('1. Install the extension: code --install-extension semgrep-1.11.0.vsix');
    console.log('2. Follow the TESTING_GUIDE.md for manual testing');
    console.log('3. Test with a real enterprise domain if available');
  } else {
    console.log('❌ Some tests failed. Please review the issues above.');
    process.exit(1);
  }
}

// Run tests if this script is executed directly
if (require.main === module) {
  runAllTests();
}

module.exports = {
  testPackageJson,
  testBuiltFiles,
  testVsixPackage,
  testDomainValidation,
  runAllTests
};

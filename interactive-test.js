#!/usr/bin/env node

/**
 * Interactive testing script for Semgrep VSCode Extension Custom Domain feature
 * This script guides you through manual testing steps
 */

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function askQuestion(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer.trim().toLowerCase());
    });
  });
}

function printHeader(title) {
  console.log('\n' + '='.repeat(60));
  console.log(`🧪 ${title}`);
  console.log('='.repeat(60));
}

function printStep(step, description) {
  console.log(`\n📋 Step ${step}: ${description}`);
}

function printSuccess(message) {
  console.log(`✅ ${message}`);
}

function printError(message) {
  console.log(`❌ ${message}`);
}

function printInfo(message) {
  console.log(`ℹ️  ${message}`);
}

async function testInstallation() {
  printHeader('Extension Installation Test');
  
  printStep(1, 'Install the Extension');
  console.log('Run this command in your terminal:');
  console.log('code --install-extension semgrep-1.11.0.vsix');
  console.log('\nOr install via VSCode UI:');
  console.log('1. Open VSCode');
  console.log('2. Press Ctrl+Shift+P (Cmd+Shift+P on macOS)');
  console.log('3. Type "Extensions: Install from VSIX..."');
  console.log('4. Select semgrep-1.11.0.vsix');
  console.log('5. Restart VSCode when prompted');
  
  const installed = await askQuestion('\nDid the extension install successfully? (y/n): ');
  
  if (installed === 'y' || installed === 'yes') {
    printSuccess('Extension installed successfully!');
    return true;
  } else {
    printError('Extension installation failed. Please check the installation steps.');
    return false;
  }
}

async function testCommandAvailability() {
  printHeader('Command Availability Test');
  
  printStep(1, 'Check Command Palette');
  console.log('1. Open VSCode');
  console.log('2. Press Ctrl+Shift+P (Cmd+Shift+P on macOS)');
  console.log('3. Type "Semgrep: Configure"');
  console.log('4. Look for "Semgrep: Configure Enterprise Domain" command');
  
  const commandFound = await askQuestion('\nDid you find the "Configure Enterprise Domain" command? (y/n): ');
  
  if (commandFound === 'y' || commandFound === 'yes') {
    printSuccess('New command is available!');
    return true;
  } else {
    printError('Command not found. Extension may not be loaded properly.');
    return false;
  }
}

async function testDomainConfiguration() {
  printHeader('Domain Configuration Test');
  
  printStep(1, 'Test Valid Domain Configuration');
  console.log('1. Run "Semgrep: Configure Enterprise Domain" command');
  console.log('2. Enter: tidalresistance.semgrep.dev');
  console.log('3. Check if it accepts the domain and shows success message');
  
  const validDomain = await askQuestion('\nDid it accept the valid domain? (y/n): ');
  
  printStep(2, 'Test Invalid Domain Validation');
  console.log('1. Run the command again');
  console.log('2. Try entering: semgrep.dev (should be rejected)');
  console.log('3. Try entering: -invalid.semgrep.dev (should be rejected)');
  console.log('4. Try entering: invalid.com (should be rejected)');
  
  const invalidDomain = await askQuestion('\nDid it reject the invalid domains with error messages? (y/n): ');
  
  printStep(3, 'Test Empty Domain (Reset)');
  console.log('1. Run the command again');
  console.log('2. Clear the input field (leave empty)');
  console.log('3. Check if it resets to default with appropriate message');
  
  const emptyDomain = await askQuestion('\nDid it handle empty domain correctly? (y/n): ');
  
  const allPassed = (validDomain === 'y' || validDomain === 'yes') &&
                   (invalidDomain === 'y' || invalidDomain === 'yes') &&
                   (emptyDomain === 'y' || emptyDomain === 'yes');
  
  if (allPassed) {
    printSuccess('Domain configuration tests passed!');
    return true;
  } else {
    printError('Some domain configuration tests failed.');
    return false;
  }
}

async function testSettingsIntegration() {
  printHeader('Settings Integration Test');
  
  printStep(1, 'Check Settings UI');
  console.log('1. Go to VSCode Settings (Ctrl+, or Cmd+,)');
  console.log('2. Search for "semgrep custom"');
  console.log('3. Look for "Semgrep › Custom Domain" setting');
  
  const settingFound = await askQuestion('\nDid you find the custom domain setting? (y/n): ');
  
  printStep(2, 'Test Settings Persistence');
  console.log('1. Set a custom domain in settings: test-company.semgrep.dev');
  console.log('2. Restart VSCode');
  console.log('3. Check if the setting persisted');
  
  const settingPersisted = await askQuestion('\nDid the setting persist after restart? (y/n): ');
  
  const allPassed = (settingFound === 'y' || settingFound === 'yes') &&
                   (settingPersisted === 'y' || settingPersisted === 'yes');
  
  if (allPassed) {
    printSuccess('Settings integration tests passed!');
    return true;
  } else {
    printError('Some settings integration tests failed.');
    return false;
  }
}

async function testLSPIntegration() {
  printHeader('LSP Server Integration Test');
  
  printStep(1, 'Enable Verbose Logging');
  console.log('1. Go to Settings');
  console.log('2. Search for "semgrep trace"');
  console.log('3. Set "Semgrep › Trace: Server" to "verbose"');
  
  printStep(2, 'Check LSP Logs');
  console.log('1. Set custom domain: test-company.semgrep.dev');
  console.log('2. Restart language server when prompted');
  console.log('3. Open Output panel (View > Output)');
  console.log('4. Select "Semgrep" from dropdown');
  console.log('5. Look for initialization logs containing custom domain');
  
  const logsFound = await askQuestion('\nDid you see custom domain in LSP initialization logs? (y/n): ');
  
  if (logsFound === 'y' || logsFound === 'yes') {
    printSuccess('LSP integration test passed!');
    return true;
  } else {
    printError('LSP integration test failed. Check Output panel for errors.');
    return false;
  }
}

async function testBackwardCompatibility() {
  printHeader('Backward Compatibility Test');
  
  printStep(1, 'Test Default Behavior');
  console.log('1. Clear custom domain setting (set to empty)');
  console.log('2. Restart language server');
  console.log('3. Try running "Semgrep: Sign in" command');
  console.log('4. Check if it still works with default semgrep.dev');
  
  const defaultWorks = await askQuestion('\nDoes the extension still work with default domain? (y/n): ');
  
  if (defaultWorks === 'y' || defaultWorks === 'yes') {
    printSuccess('Backward compatibility test passed!');
    return true;
  } else {
    printError('Backward compatibility test failed.');
    return false;
  }
}

async function runInteractiveTests() {
  console.log('🚀 Welcome to Semgrep VSCode Extension Interactive Testing!');
  console.log('This script will guide you through testing the custom domain feature.');
  console.log('\nMake sure you have VSCode closed before starting.\n');
  
  const ready = await askQuestion('Are you ready to start testing? (y/n): ');
  
  if (ready !== 'y' && ready !== 'yes') {
    console.log('Testing cancelled. Run this script again when ready.');
    rl.close();
    return;
  }
  
  const tests = [
    { name: 'Extension Installation', fn: testInstallation },
    { name: 'Command Availability', fn: testCommandAvailability },
    { name: 'Domain Configuration', fn: testDomainConfiguration },
    { name: 'Settings Integration', fn: testSettingsIntegration },
    { name: 'LSP Integration', fn: testLSPIntegration },
    { name: 'Backward Compatibility', fn: testBackwardCompatibility },
  ];
  
  let passedTests = 0;
  
  for (const test of tests) {
    const continueTest = await askQuestion(`\nReady to test ${test.name}? (y/n/skip): `);
    
    if (continueTest === 'skip') {
      console.log(`⏭️  Skipping ${test.name}`);
      continue;
    }
    
    if (continueTest !== 'y' && continueTest !== 'yes') {
      console.log('Testing stopped by user.');
      break;
    }
    
    if (await test.fn()) {
      passedTests++;
    }
  }
  
  printHeader('Test Results Summary');
  console.log(`📊 Completed Tests: ${passedTests}/${tests.length}`);
  
  if (passedTests === tests.length) {
    printSuccess('🎉 All tests passed! The custom domain feature is working correctly.');
  } else if (passedTests > 0) {
    console.log('⚠️  Some tests passed, but there may be issues to address.');
  } else {
    printError('❌ Tests failed. Please review the implementation.');
  }
  
  console.log('\n📋 Next Steps:');
  console.log('1. Test with a real enterprise domain if available');
  console.log('2. Test the complete authentication flow');
  console.log('3. Verify that Semgrep scanning works with custom domain');
  
  rl.close();
}

// Run interactive tests if this script is executed directly
if (require.main === module) {
  runInteractiveTests().catch(console.error);
}

module.exports = { runInteractiveTests };

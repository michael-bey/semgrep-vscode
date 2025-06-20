#!/usr/bin/env node

/**
 * Diagnostic script for Semgrep VSCode Extension issues
 * Helps identify common problems and suggests solutions
 */

const { execSync, spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');

console.log('🔍 Semgrep VSCode Extension Diagnostic Tool\n');

function runCommand(command, description) {
  console.log(`📋 Checking: ${description}`);
  try {
    const result = execSync(command, { encoding: 'utf8', timeout: 10000 });
    console.log(`✅ Success: ${result.trim()}`);
    return { success: true, output: result.trim() };
  } catch (error) {
    console.log(`❌ Failed: ${error.message}`);
    return { success: false, error: error.message };
  }
}

function checkFileExists(filePath, description) {
  console.log(`📋 Checking: ${description}`);
  if (fs.existsSync(filePath)) {
    console.log(`✅ Found: ${filePath}`);
    return true;
  } else {
    console.log(`❌ Not found: ${filePath}`);
    return false;
  }
}

function checkEnvironment() {
  console.log('🖥️  System Environment Check');
  console.log('='.repeat(50));
  
  console.log(`OS: ${os.type()} ${os.release()}`);
  console.log(`Architecture: ${os.arch()}`);
  console.log(`Node.js: ${process.version}`);
  console.log(`Platform: ${process.platform}`);
  console.log('');
}

function checkSemgrepInstallation() {
  console.log('🔧 Semgrep Installation Check');
  console.log('='.repeat(50));
  
  // Check if semgrep is in PATH
  const semgrepVersion = runCommand('semgrep --version', 'Semgrep CLI version');
  
  if (!semgrepVersion.success) {
    console.log('\n💡 Semgrep CLI not found. Try installing it:');
    console.log('   pip install semgrep');
    console.log('   OR');
    console.log('   npm install -g @semgrep/semgrep');
    return false;
  }
  
  // Check if semgrep can run basic commands
  const semgrepHelp = runCommand('semgrep --help', 'Semgrep CLI help');
  
  return semgrepVersion.success && semgrepHelp.success;
}

function checkPythonEnvironment() {
  console.log('\n🐍 Python Environment Check');
  console.log('='.repeat(50));
  
  const pythonVersion = runCommand('python --version', 'Python version');
  const python3Version = runCommand('python3 --version', 'Python3 version');
  const pipVersion = runCommand('pip --version', 'Pip version');
  
  return pythonVersion.success || python3Version.success;
}

function checkNodeEnvironment() {
  console.log('\n📦 Node.js Environment Check');
  console.log('='.repeat(50));
  
  const nodeVersion = runCommand('node --version', 'Node.js version');
  const npmVersion = runCommand('npm --version', 'NPM version');
  
  return nodeVersion.success && npmVersion.success;
}

function checkVSCodeExtension() {
  console.log('\n🔌 VSCode Extension Check');
  console.log('='.repeat(50));
  
  // Check if extension file exists
  const extensionExists = checkFileExists('semgrep-1.11.0.vsix', 'Extension VSIX file');
  
  // Check if VSCode is available
  const vscodeVersion = runCommand('code --version', 'VSCode CLI version');
  
  return extensionExists && vscodeVersion.success;
}

function checkCommonPaths() {
  console.log('\n📁 Common Installation Paths Check');
  console.log('='.repeat(50));
  
  const commonPaths = [
    // Windows paths
    'C:\\Python39\\Scripts\\semgrep.exe',
    'C:\\Python310\\Scripts\\semgrep.exe',
    'C:\\Python311\\Scripts\\semgrep.exe',
    'C:\\Users\\' + os.userInfo().username + '\\AppData\\Local\\Programs\\Python\\Python39\\Scripts\\semgrep.exe',
    'C:\\Users\\' + os.userInfo().username + '\\AppData\\Roaming\\npm\\semgrep.cmd',
    
    // Unix-like paths (just in case)
    '/usr/local/bin/semgrep',
    '/usr/bin/semgrep',
    path.join(os.homedir(), '.local', 'bin', 'semgrep'),
  ];
  
  let found = false;
  for (const semgrepPath of commonPaths) {
    if (fs.existsSync(semgrepPath)) {
      console.log(`✅ Found Semgrep at: ${semgrepPath}`);
      found = true;
    }
  }
  
  if (!found) {
    console.log('❌ Semgrep not found in common installation paths');
  }
  
  return found;
}

function provideSolutions() {
  console.log('\n💡 Recommended Solutions');
  console.log('='.repeat(50));
  
  console.log('1. Install Semgrep CLI:');
  console.log('   pip install semgrep');
  console.log('   (Make sure Python and pip are installed)');
  console.log('');
  
  console.log('2. Alternative installation methods:');
  console.log('   npm install -g @semgrep/semgrep');
  console.log('   (Requires Node.js and npm)');
  console.log('');
  
  console.log('3. If Semgrep is installed but not found:');
  console.log('   - Add Semgrep to your PATH environment variable');
  console.log('   - Or configure the path in VSCode settings:');
  console.log('     Settings > Search "semgrep path" > Set full path to semgrep.exe');
  console.log('');
  
  console.log('4. Windows-specific tips:');
  console.log('   - Restart your terminal/VSCode after installation');
  console.log('   - Check if Python Scripts directory is in PATH');
  console.log('   - Try running commands in Administrator mode');
  console.log('');
  
  console.log('5. Verify installation:');
  console.log('   semgrep --version');
  console.log('   semgrep --help');
}

async function runDiagnostics() {
  checkEnvironment();
  
  const semgrepOk = checkSemgrepInstallation();
  const pythonOk = checkPythonEnvironment();
  const nodeOk = checkNodeEnvironment();
  const extensionOk = checkVSCodeExtension();
  const pathsChecked = checkCommonPaths();
  
  console.log('\n📊 Diagnostic Summary');
  console.log('='.repeat(50));
  console.log(`Semgrep CLI: ${semgrepOk ? '✅' : '❌'}`);
  console.log(`Python Environment: ${pythonOk ? '✅' : '❌'}`);
  console.log(`Node.js Environment: ${nodeOk ? '✅' : '❌'}`);
  console.log(`VSCode Extension: ${extensionOk ? '✅' : '❌'}`);
  
  if (!semgrepOk) {
    provideSolutions();
  } else {
    console.log('\n🎉 Semgrep CLI is properly installed!');
    console.log('The VSCode extension should work now.');
    console.log('Try restarting VSCode and reinstalling the extension.');
  }
}

// Run diagnostics
runDiagnostics().catch(console.error);

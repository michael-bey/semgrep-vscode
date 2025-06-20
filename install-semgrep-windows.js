#!/usr/bin/env node

/**
 * Windows Semgrep installer script
 * Downloads and sets up Semgrep CLI for Windows
 */

const https = require('https');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🔧 Installing Semgrep CLI for Windows...\n');

// Create a local bin directory
const binDir = path.join(__dirname, 'bin');
if (!fs.existsSync(binDir)) {
  fs.mkdirSync(binDir);
  console.log(`📁 Created directory: ${binDir}`);
}

// For now, let's try to install Python first using chocolatey if available
function tryInstallPython() {
  console.log('🐍 Attempting to install Python...');
  
  try {
    // Try chocolatey first
    execSync('choco install python3 -y', { stdio: 'inherit' });
    console.log('✅ Python installed via Chocolatey');
    return true;
  } catch (error) {
    console.log('❌ Chocolatey not available or failed');
  }
  
  try {
    // Try winget
    execSync('winget install Python.Python.3.11', { stdio: 'inherit' });
    console.log('✅ Python installed via winget');
    return true;
  } catch (error) {
    console.log('❌ winget not available or failed');
  }
  
  return false;
}

function installSemgrepViaPip() {
  console.log('📦 Installing Semgrep via pip...');
  
  try {
    execSync('pip install semgrep', { stdio: 'inherit' });
    console.log('✅ Semgrep installed successfully!');
    return true;
  } catch (error) {
    console.log('❌ Failed to install Semgrep via pip');
    return false;
  }
}

function testSemgrepInstallation() {
  console.log('🧪 Testing Semgrep installation...');
  
  try {
    const version = execSync('semgrep --version', { encoding: 'utf8' });
    console.log(`✅ Semgrep is working! Version: ${version.trim()}`);
    return true;
  } catch (error) {
    console.log('❌ Semgrep test failed');
    return false;
  }
}

function provideFallbackInstructions() {
  console.log('\n📋 Manual Installation Instructions');
  console.log('='.repeat(50));
  console.log('Since automatic installation failed, please install manually:');
  console.log('');
  console.log('Option 1: Install Python and pip');
  console.log('1. Download Python from: https://www.python.org/downloads/');
  console.log('2. During installation, check "Add Python to PATH"');
  console.log('3. Open a new Command Prompt and run: pip install semgrep');
  console.log('');
  console.log('Option 2: Use Windows Package Manager');
  console.log('1. Install Python: winget install Python.Python.3.11');
  console.log('2. Install Semgrep: pip install semgrep');
  console.log('');
  console.log('Option 3: Use Chocolatey');
  console.log('1. Install Chocolatey: https://chocolatey.org/install');
  console.log('2. Install Python: choco install python3');
  console.log('3. Install Semgrep: pip install semgrep');
  console.log('');
  console.log('After installation:');
  console.log('1. Restart your terminal/VSCode');
  console.log('2. Verify with: semgrep --version');
  console.log('3. Reinstall the VSCode extension');
}

async function main() {
  console.log('Starting Semgrep installation process...\n');
  
  // Try to install Python
  const pythonInstalled = tryInstallPython();
  
  if (pythonInstalled) {
    // Wait a moment for PATH to update
    console.log('⏳ Waiting for PATH to update...');
    await new Promise(resolve => setTimeout(resolve, 5000));
    
    // Try to install Semgrep
    const semgrepInstalled = installSemgrepViaPip();
    
    if (semgrepInstalled) {
      const semgrepWorking = testSemgrepInstallation();
      
      if (semgrepWorking) {
        console.log('\n🎉 Success! Semgrep is installed and working.');
        console.log('You can now restart VSCode and try the extension again.');
        return;
      }
    }
  }
  
  // If we get here, automatic installation failed
  provideFallbackInstructions();
}

main().catch(console.error);

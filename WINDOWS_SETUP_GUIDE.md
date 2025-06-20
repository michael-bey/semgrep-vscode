# 🪟 Windows Setup Guide for Semgrep VSCode Extension

## The Issue
The Semgrep VSCode extension requires the Semgrep CLI to be installed, but it's not currently installed on your system.

## 🚀 Quick Solution (Recommended)

### Step 1: Install Python
1. Go to https://www.python.org/downloads/
2. Download Python 3.11 or later
3. **IMPORTANT**: During installation, check "Add Python to PATH"
4. Complete the installation

### Step 2: Install Semgrep CLI
Open Command Prompt (or PowerShell) and run:
```bash
pip install semgrep
```

### Step 3: Verify Installation
```bash
semgrep --version
```

### Step 4: Restart VSCode
1. Close VSCode completely
2. Reopen VSCode
3. Try installing the extension again

## 🔧 Alternative Methods

### Method 1: Using Windows Package Manager (winget)
```bash
# Install Python
winget install Python.Python.3.11

# Install Semgrep
pip install semgrep
```

### Method 2: Using Chocolatey
```bash
# Install Chocolatey first: https://chocolatey.org/install
# Then install Python
choco install python3

# Install Semgrep
pip install semgrep
```

## 🧪 Testing the Installation

### Test 1: Verify Semgrep CLI
```bash
semgrep --version
semgrep --help
```

### Test 2: Test with Sample File
1. Create a test file `test.py`:
```python
import hashlib
password = "hardcoded_password"
hash = hashlib.md5(password.encode()).hexdigest()
```

2. Run Semgrep:
```bash
semgrep --config=auto test.py
```

### Test 3: VSCode Extension
1. Restart VSCode
2. Install the extension: `code --install-extension semgrep-1.11.0.vsix`
3. Check for errors in Output panel

## 🚨 Troubleshooting

### Issue: "semgrep is not recognized"
**Solution**: 
- Restart your terminal/Command Prompt
- Make sure Python Scripts directory is in PATH
- Try running in Administrator mode

### Issue: "pip is not recognized"
**Solution**:
- Reinstall Python with "Add to PATH" checked
- Or manually add Python to PATH

### Issue: Extension still fails
**Solution**:
1. Check VSCode Output panel (View > Output > Select "Semgrep")
2. Look for specific error messages
3. Try setting Semgrep path manually in VSCode settings

## 📍 Manual Path Configuration

If Semgrep is installed but VSCode can't find it:

1. Find where Semgrep is installed:
```bash
where semgrep
```

2. In VSCode:
   - Go to Settings (`Ctrl+,`)
   - Search for "semgrep path"
   - Set "Semgrep › Path" to the full path (e.g., `C:\Python311\Scripts\semgrep.exe`)

## 🎯 Expected Results

After successful installation, you should see:
- ✅ No errors in VSCode Output panel
- ✅ Semgrep commands available in Command Palette
- ✅ Extension activates without issues
- ✅ Custom domain configuration command works

## 📞 Still Having Issues?

If you're still having problems:

1. **Check Python Installation**:
   ```bash
   python --version
   pip --version
   ```

2. **Check Semgrep Installation**:
   ```bash
   semgrep --version
   ```

3. **Check VSCode Logs**:
   - Open Output panel
   - Select "Semgrep" channel
   - Look for detailed error messages

4. **Try Clean Installation**:
   - Uninstall the extension
   - Restart VSCode
   - Reinstall the extension

## 🎉 Success Indicators

You'll know everything is working when:
- Semgrep CLI responds to `semgrep --version`
- VSCode extension loads without errors
- You can run `Semgrep: Configure Enterprise Domain` command
- No red error messages in the status bar

---

**Next Steps**: Once Semgrep CLI is installed, we can continue testing the custom domain functionality!

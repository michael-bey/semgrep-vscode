# Semgrep VSCode Extension - Custom Domain Testing Guide

## 🎯 Overview
This guide will help you test the new custom domain functionality for Semgrep enterprise customers.

## 📦 Installation

### Step 1: Install the Extension
1. Open VSCode
2. Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on macOS) to open Command Palette
3. Type "Extensions: Install from VSIX..."
4. Select the file: `semgrep-1.11.0.vsix`
5. Restart VSCode when prompted

### Step 2: Verify Installation
1. Open Command Palette (`Ctrl+Shift+P`)
2. Type "Semgrep" - you should see all Semgrep commands including the new:
   - `Semgrep: Configure Enterprise Domain`

## 🧪 Test Cases

### Test 1: Configuration UI and Validation

#### Test 1.1: Valid Domain Configuration
1. Open Command Palette (`Ctrl+Shift+P`)
2. Run `Semgrep: Configure Enterprise Domain`
3. Enter: `tidalresistance.semgrep.dev`
4. ✅ **Expected**: Should accept and show success message with restart prompt

#### Test 1.2: Invalid Domain Validation
Try these invalid inputs (each should show validation error):
- `semgrep.dev` (base domain not allowed)
- `-invalid.semgrep.dev` (starts with hyphen)
- `invalid-.semgrep.dev` (ends with hyphen)
- `sub.domain.semgrep.dev` (multiple subdomains)
- `invalid.com` (wrong domain)

#### Test 1.3: Empty Domain (Reset to Default)
1. Run `Semgrep: Configure Enterprise Domain`
2. Clear the input field (leave empty)
3. ✅ **Expected**: Should reset to default and show appropriate message

### Test 2: Settings Integration

#### Test 2.1: Settings UI
1. Go to VSCode Settings (`Ctrl+,`)
2. Search for "semgrep custom"
3. ✅ **Expected**: Should find "Semgrep › Custom Domain" setting
4. Try entering various values and verify validation

#### Test 2.2: Settings Persistence
1. Set a custom domain via settings
2. Restart VSCode
3. Check settings again
4. ✅ **Expected**: Domain should persist across restarts

### Test 3: LSP Server Integration

#### Test 3.1: Check LSP Initialization
1. Set custom domain: `test-company.semgrep.dev`
2. Open VSCode Output panel (`View > Output`)
3. Select "Semgrep" from dropdown
4. Look for initialization logs
5. ✅ **Expected**: Should see custom domain in initialization options

#### Test 3.2: Language Server Restart
1. Configure a custom domain
2. Click "Restart Language Server" when prompted
3. ✅ **Expected**: Should restart without errors

### Test 4: Authentication Flow Testing

#### Test 4.1: Default Domain (Backward Compatibility)
1. Ensure no custom domain is set (empty)
2. Run `Semgrep: Sign in`
3. ✅ **Expected**: Should open browser to `semgrep.dev` login

#### Test 4.2: Custom Domain Authentication
1. Set custom domain: `your-test-domain.semgrep.dev`
2. Restart language server
3. Run `Semgrep: Sign in`
4. ✅ **Expected**: Should attempt to use custom domain for authentication

**Note**: For full authentication testing, you'll need access to a real enterprise domain.

### Test 5: Edge Cases

#### Test 5.1: Configuration During Active Session
1. Start with default domain
2. Sign in (if possible)
3. Change to custom domain
4. ✅ **Expected**: Should prompt for language server restart

#### Test 5.2: Invalid Domain After Manual Edit
1. Go to settings JSON (`Ctrl+Shift+P` > "Preferences: Open Settings (JSON)")
2. Manually add: `"semgrep.customDomain": "invalid-domain"`
3. Restart VSCode
4. ✅ **Expected**: Should handle gracefully, possibly fall back to default

## 🔍 Debugging and Logs

### Enable Verbose Logging
1. Go to Settings
2. Search for "semgrep trace"
3. Set "Semgrep › Trace: Server" to "verbose"
4. Restart language server
5. Check Output panel for detailed logs

### Key Log Points to Check
- Custom domain in initialization options
- Authentication URL generation
- LSP server startup messages

## 📋 Test Results Checklist

- [ ] Extension installs successfully
- [ ] New command appears in Command Palette
- [ ] Domain validation works correctly
- [ ] Settings UI shows custom domain option
- [ ] Settings persist across restarts
- [ ] LSP server receives custom domain
- [ ] Language server restarts successfully
- [ ] Backward compatibility maintained
- [ ] Error handling works properly

## 🚨 Common Issues and Solutions

### Issue: Extension doesn't load
- **Solution**: Check VSCode Developer Console (`Help > Toggle Developer Tools`)

### Issue: Command not found
- **Solution**: Restart VSCode completely

### Issue: Settings not saving
- **Solution**: Check VSCode settings permissions

### Issue: LSP server errors
- **Solution**: Check Output panel for detailed error messages

## 📞 Need Help?

If you encounter any issues during testing:
1. Check the VSCode Output panel (Semgrep channel)
2. Enable verbose logging for more details
3. Note the exact steps that caused the issue
4. Check VSCode Developer Console for JavaScript errors

## 🎉 Success Criteria

The implementation is successful if:
1. ✅ All configuration UI tests pass
2. ✅ Domain validation works correctly
3. ✅ Settings integration functions properly
4. ✅ LSP server receives custom domain
5. ✅ Backward compatibility is maintained
6. ✅ No breaking changes to existing functionality

# 🚀 Quick Test Reference - Semgrep Custom Domain

## Installation Commands
```bash
# Install extension
code --install-extension semgrep-1.11.0.vsix

# Or via VSCode UI: Ctrl+Shift+P > "Extensions: Install from VSIX..."
```

## Test Commands to Try

### 1. Configuration Command
- **Command**: `Semgrep: Configure Enterprise Domain`
- **Valid inputs**: `tidalresistance.semgrep.dev`, `my-company.semgrep.dev`
- **Invalid inputs**: `semgrep.dev`, `-invalid.semgrep.dev`, `invalid.com`

### 2. Settings Path
- **Location**: Settings > Search "semgrep custom"
- **Setting**: `Semgrep › Custom Domain`

### 3. Other Commands to Verify
- `Semgrep: Sign in` (should use custom domain)
- `Semgrep: Restart Language Server`

## Quick Validation Tests

### ✅ Domain Pattern Tests
```
✓ Valid: tidalresistance.semgrep.dev
✓ Valid: my-company.semgrep.dev  
✓ Valid: a.semgrep.dev
✓ Valid: company123.semgrep.dev
✗ Invalid: semgrep.dev
✗ Invalid: -invalid.semgrep.dev
✗ Invalid: invalid-.semgrep.dev
✗ Invalid: sub.domain.semgrep.dev
✗ Invalid: invalid.com
```

### 🔍 Where to Look for Logs
1. **Output Panel**: View > Output > Select "Semgrep"
2. **Developer Console**: Help > Toggle Developer Tools
3. **Settings**: Enable "Semgrep › Trace: Server" = "verbose"

### 🎯 Key Things to Verify
- [ ] Extension loads without errors
- [ ] New command appears in Command Palette
- [ ] Domain validation works correctly
- [ ] Settings UI shows custom domain option
- [ ] Settings persist across VSCode restarts
- [ ] LSP server receives custom domain in logs
- [ ] Default behavior still works (backward compatibility)

### 🚨 Common Issues
- **Extension not loading**: Check Developer Console for errors
- **Command not found**: Restart VSCode completely
- **Settings not saving**: Check VSCode permissions
- **LSP errors**: Check Output panel for details

### 📞 Quick Debug Steps
1. Enable verbose logging
2. Check Output panel (Semgrep channel)
3. Look for custom domain in initialization logs
4. Verify no JavaScript errors in Developer Console

## Test Scenarios

### Scenario 1: Enterprise Customer Setup
1. Install extension
2. Run `Semgrep: Configure Enterprise Domain`
3. Enter: `yourcompany.semgrep.dev`
4. Restart language server
5. Try sign-in (should use custom domain)

### Scenario 2: Default User (Backward Compatibility)
1. Ensure no custom domain set
2. Try sign-in (should use semgrep.dev)
3. Verify all existing functionality works

### Scenario 3: Domain Change
1. Set custom domain
2. Sign in (if possible)
3. Change domain
4. Verify restart prompt appears
5. Test new domain works

## Success Criteria ✅
- All commands work without errors
- Domain validation prevents invalid inputs
- Settings persist correctly
- LSP server receives custom domain
- Backward compatibility maintained
- No breaking changes to existing features

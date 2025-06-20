#!/bin/bash

# Test script for Python and Semgrep installation on Windows Git Bash

echo "🔍 Testing Python and Semgrep Installation"
echo "=========================================="

# Test Python installation
echo ""
echo "📋 Testing Python installation..."

if command -v python &> /dev/null; then
    echo "✅ Python found: $(python --version)"
    PYTHON_CMD="python"
elif command -v python3 &> /dev/null; then
    echo "✅ Python3 found: $(python3 --version)"
    PYTHON_CMD="python3"
elif command -v py &> /dev/null; then
    echo "✅ Python (py) found: $(py --version)"
    PYTHON_CMD="py"
else
    echo "❌ Python not found in PATH"
    echo ""
    echo "💡 Try these common Windows Python paths:"
    
    # Check common Python installation paths
    COMMON_PATHS=(
        "/c/Users/$USER/AppData/Local/Programs/Python/Python311/python.exe"
        "/c/Users/$USER/AppData/Local/Programs/Python/Python310/python.exe"
        "/c/Users/$USER/AppData/Local/Programs/Python/Python39/python.exe"
        "/c/Python311/python.exe"
        "/c/Python310/python.exe"
        "/c/Python39/python.exe"
    )
    
    for path in "${COMMON_PATHS[@]}"; do
        if [ -f "$path" ]; then
            echo "✅ Found Python at: $path"
            echo "   Version: $($path --version 2>&1)"
            PYTHON_CMD="$path"
            break
        fi
    done
    
    if [ -z "$PYTHON_CMD" ]; then
        echo "❌ Python not found in common locations"
        echo ""
        echo "📋 Please install Python:"
        echo "1. Go to https://www.python.org/downloads/"
        echo "2. Download Python 3.11+ for Windows"
        echo "3. During installation, check 'Add Python to PATH'"
        echo "4. Restart Git Bash after installation"
        exit 1
    fi
fi

# Test pip
echo ""
echo "📋 Testing pip installation..."

if command -v pip &> /dev/null; then
    echo "✅ Pip found: $(pip --version)"
    PIP_CMD="pip"
elif $PYTHON_CMD -m pip --version &> /dev/null; then
    echo "✅ Pip found via python -m pip: $($PYTHON_CMD -m pip --version)"
    PIP_CMD="$PYTHON_CMD -m pip"
else
    echo "❌ Pip not found"
    echo "💡 Try installing pip: $PYTHON_CMD -m ensurepip --upgrade"
    exit 1
fi

# Test Semgrep installation
echo ""
echo "📋 Testing Semgrep installation..."

if command -v semgrep &> /dev/null; then
    echo "✅ Semgrep found: $(semgrep --version)"
elif $PYTHON_CMD -m semgrep --version &> /dev/null; then
    echo "✅ Semgrep found via python -m semgrep: $($PYTHON_CMD -m semgrep --version)"
else
    echo "❌ Semgrep not found"
    echo ""
    echo "📦 Installing Semgrep..."
    
    if $PIP_CMD install semgrep; then
        echo "✅ Semgrep installed successfully!"
        
        # Test again
        if command -v semgrep &> /dev/null; then
            echo "✅ Semgrep is now available: $(semgrep --version)"
        elif $PYTHON_CMD -m semgrep --version &> /dev/null; then
            echo "✅ Semgrep is available via: $PYTHON_CMD -m semgrep"
            echo "   Version: $($PYTHON_CMD -m semgrep --version)"
        else
            echo "⚠️  Semgrep installed but not found in PATH"
            echo "💡 You may need to restart your terminal or use: $PYTHON_CMD -m semgrep"
        fi
    else
        echo "❌ Failed to install Semgrep"
        exit 1
    fi
fi

# Test Semgrep functionality
echo ""
echo "📋 Testing Semgrep functionality..."

# Create a test file
cat > test_sample.py << 'EOF'
import hashlib

# This should trigger a Semgrep finding
def insecure_hash(data):
    return hashlib.md5(data.encode()).hexdigest()

# Hardcoded secret
API_KEY = "sk-1234567890abcdef"
EOF

echo "Created test file: test_sample.py"

# Try to run Semgrep
if command -v semgrep &> /dev/null; then
    SEMGREP_CMD="semgrep"
elif $PYTHON_CMD -m semgrep --version &> /dev/null; then
    SEMGREP_CMD="$PYTHON_CMD -m semgrep"
else
    echo "❌ Cannot run Semgrep"
    exit 1
fi

echo "Running: $SEMGREP_CMD --config=auto test_sample.py"

if $SEMGREP_CMD --config=auto test_sample.py; then
    echo "✅ Semgrep is working correctly!"
else
    echo "⚠️  Semgrep ran but may have issues (this is normal for first run)"
fi

# Clean up
rm -f test_sample.py

echo ""
echo "🎉 Installation Summary"
echo "======================"
echo "Python: $PYTHON_CMD"
echo "Pip: $PIP_CMD"
echo "Semgrep: $SEMGREP_CMD"
echo ""
echo "✅ Ready to test VSCode extension!"
echo "Next steps:"
echo "1. Restart VSCode"
echo "2. Install extension: code --install-extension semgrep-1.11.0.vsix"
echo "3. Test the custom domain feature"

# Sample Python file for testing Semgrep extension
import hashlib

# This should trigger a Semgrep finding (insecure hash)
def insecure_hash(data):
    return hashlib.md5(data.encode()).hexdigest()

# This should also trigger a finding (hardcoded secret)
API_KEY = "sk-1234567890abcdef"

def main():
    data = "test data"
    hash_value = insecure_hash(data)
    print(f"Hash: {hash_value}")
    print(f"API Key: {API_KEY}")

if __name__ == "__main__":
    main()

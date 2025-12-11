# Selenium Tests

This directory contains Selenium tests for the Nuxt Naive UI project, including performance testing for the quote generation flow.

## Quick Setup

### Windows
```bash
tests\setup.bat
```

### Linux/Mac
```bash
chmod +x tests/setup.sh
tests/setup.sh
```

### Manual Setup

1. Install Python dependencies:
```bash
pip install -r requirements.txt
```

2. Make sure the Nuxt development server is running:
```bash
npm run dev
```

## Running Tests

### Diagnostic Test (if tests are hanging):
If tests are hanging or not progressing, run the diagnostic test first:
```bash
pytest tests/test_simple.py -v -s
```
This will help identify if the issue is with:
- Server connectivity
- ChromeDriver installation
- WebDriver creation

### Using npm scripts:
```bash
# Run all tests
npm run test

# Run quote flow test only
npm run test:quote
```

### Using pytest directly:
```bash
# Run all tests
pytest tests/ -v -s

# Run specific test file
pytest tests/test_quote_flow.py -v -s

# Run with timeout
pytest tests/test_quote_flow.py -v -s --timeout=300

# Run with performance metrics
pytest tests/test_quote_flow.py -v -s --tb=short
```

## Troubleshooting

### Test hangs during setup
1. **Check if server is running**: Make sure `npm run dev` is running in another terminal
2. **Run diagnostic test**: `pytest tests/test_simple.py -v -s`
3. **Check ChromeDriver**: The first run downloads ChromeDriver which can take time
4. **Check firewall/antivirus**: May block ChromeDriver download

### ChromeDriver installation issues (Network Timeout)

If ChromeDriverManager times out when downloading:

**Quick Fix - Manual ChromeDriver Setup:**

1. **Download ChromeDriver manually:**
   - Visit: https://googlechromelabs.github.io/chrome-for-testing/
   - Download the version matching your Chrome browser
   - Extract `chromedriver.exe`

2. **Place ChromeDriver in one of these locations:**
   - Project root: `nuxt-naive-project\chromedriver.exe`
   - System PATH (e.g., `C:\Windows\System32\`)
   - Or set environment variable: `$env:CHROMEDRIVER_PATH = "C:\path\to\chromedriver.exe"`

3. **The test will automatically detect and use it**

See `CHROMEDRIVER_SETUP.md` for detailed instructions.

**Alternative: Use Selenium 4.6+ built-in manager:**
```bash
pip install --upgrade selenium
```

### Server not accessible
- Verify the server is running: `curl http://localhost:3000` or open in browser
- Check if port 3000 is already in use
- Try a different port if needed

## Test Files

- `test_quote_flow.py`: Tests the complete quote generation flow:
  - Loads marketplace landing page (measures load time)
  - Clicks "Cotizar Ahora" button
  - Selects brand "Yamaha"
  - Selects model "MT07"
  - Selects plazo "12 meses"
  - Selects insurance "Financiado"
  - Generates quote
  - Logs in with existing user (testeodelbueno1231@testing.com, 2560484984)

## Performance Testing

The test includes performance measurements:
- **Page Load Time**: Measures time to load the marketplace landing page
- **Navigation Time**: Tracks time between steps
- **API Response Time**: Waits for quote generation API calls

Performance metrics are printed to the console during test execution.

## Configuration

- **Base URL**: Tests run against `http://localhost:3000` by default
- **Timeout**: Default timeout is 20 seconds for element waits
- **Browser**: Chrome (ChromeDriver is automatically managed)
- **Headless Mode**: Uncomment the headless option in the test file to run without browser UI

## Test User Credentials

The test uses these existing user credentials:
- **Email**: testeodelbueno1231@testing.com
- **Phone**: 2560484984

## Notes

- ChromeDriver is automatically downloaded and managed by `webdriver-manager`
- Tests include performance measurements for page load times
- Tests use explicit waits to handle async operations
- For headless mode, uncomment the headless option in the test file
- Tests are designed to be resilient to minor UI changes with multiple selector strategies


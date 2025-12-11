# ChromeDriver Setup Guide

If ChromeDriverManager is timing out or failing, you can manually install ChromeDriver.

## Option 1: Download and Add to PATH (Recommended)

1. **Find your Chrome version:**
   - Open Chrome
   - Go to `chrome://version/`
   - Note the version number (e.g., 131.0.6778.85)

2. **Download ChromeDriver:**
   - Visit: https://googlechromelabs.github.io/chrome-for-testing/
   - Select your Chrome version
   - Download `chromedriver-win64.zip` (for Windows)

3. **Extract and Install:**
   - Extract the zip file
   - Copy `chromedriver.exe` to one of these locations:
     - `C:\Windows\System32\` (requires admin)
     - Or add to your PATH environment variable
     - Or place in the project root: `nuxt-naive-project\chromedriver.exe`

4. **Verify:**
   ```bash
   chromedriver --version
   ```

## Option 2: Use Environment Variable

1. Download ChromeDriver as above
2. Place `chromedriver.exe` in a folder (e.g., `C:\tools\chromedriver\`)
3. Set environment variable:
   ```powershell
   $env:CHROMEDRIVER_PATH = "C:\tools\chromedriver\chromedriver.exe"
   ```

## Option 3: Use Selenium 4.6+ Built-in Manager

Selenium 4.6+ has built-in driver management. Update selenium:

```bash
pip install --upgrade selenium
```

Then the test will automatically use Selenium's driver manager.

## Quick Fix for Network Issues

If you have network/firewall issues, try:

1. **Use a proxy** (if needed):
   ```python
   os.environ['HTTP_PROXY'] = 'http://your-proxy:port'
   os.environ['HTTPS_PROXY'] = 'http://your-proxy:port'
   ```

2. **Pre-download ChromeDriver:**
   - Download manually once
   - Place in project root
   - The test will use it automatically

3. **Disable antivirus temporarily** (if it's blocking the download)


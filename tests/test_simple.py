"""
Simple diagnostic test to identify where the test is hanging
"""
import time
import requests
from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.chrome.options import Options
from webdriver_manager.chrome import ChromeDriverManager
import pytest


def test_server_connectivity():
    """Test if the server is accessible"""
    print("\n[TEST] Checking server connectivity...")
    try:
        response = requests.get("http://localhost:3000", timeout=5)
        print(f"✓ Server is accessible (Status: {response.status_code})")
        assert response.status_code == 200
    except requests.exceptions.RequestException as e:
        print(f"✗ Server is not accessible: {e}")
        print("  Please make sure the Nuxt dev server is running: npm run dev")
        pytest.skip("Server not accessible")


def test_chromedriver_setup():
    """Test ChromeDriver installation and WebDriver creation"""
    print("\n[TEST] Testing ChromeDriver setup...")
    
    try:
        print("[TEST] Step 1: Installing ChromeDriver...")
        import os
        os.environ['WDM_LOG_LEVEL'] = '0'
        
        service = Service(ChromeDriverManager().install())
        print("✓ ChromeDriver installed")
        
        print("[TEST] Step 2: Creating Chrome options...")
        chrome_options = Options()
        chrome_options.add_argument('--no-sandbox')
        chrome_options.add_argument('--disable-dev-shm-usage')
        chrome_options.add_argument('--window-size=1920,1080')
        print("✓ Chrome options created")
        
        print("[TEST] Step 3: Creating WebDriver instance...")
        driver = webdriver.Chrome(service=service, options=chrome_options)
        print("✓ WebDriver created successfully")
        print(f"  Browser: {driver.capabilities.get('browserName')} {driver.capabilities.get('browserVersion')}")
        
        print("[TEST] Step 4: Opening a test page...")
        driver.get("http://localhost:3000")
        print("✓ Page opened")
        
        time.sleep(2)
        print(f"  Current URL: {driver.current_url}")
        print(f"  Page title: {driver.title}")
        
        print("[TEST] Step 5: Closing browser...")
        driver.quit()
        print("✓ Browser closed")
        
        print("\n✓ All setup steps completed successfully!")
        
    except Exception as e:
        print(f"\n✗ Error during setup: {e}")
        import traceback
        traceback.print_exc()
        raise


if __name__ == "__main__":
    pytest.main([__file__, "-v", "-s"])


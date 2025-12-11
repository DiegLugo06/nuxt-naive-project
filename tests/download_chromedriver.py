"""
Helper script to download ChromeDriver manually
Run this if ChromeDriverManager is timing out
"""
import os
import requests
import zipfile
import shutil
from pathlib import Path

def get_chrome_version():
    """Try to detect Chrome version"""
    import subprocess
    try:
        # Windows registry method
        result = subprocess.run(
            ['reg', 'query', 'HKEY_CURRENT_USER\\Software\\Google\\Chrome\\BLBeacon', '/v', 'version'],
            capture_output=True,
            text=True
        )
        if result.returncode == 0:
            version = result.stdout.split()[-1]
            major_version = version.split('.')[0]
            return major_version
    except:
        pass
    
    print("Could not auto-detect Chrome version.")
    print("Please visit: https://googlechromelabs.github.io/chrome-for-testing/")
    return None

def download_chromedriver(version=None):
    """Download ChromeDriver for Windows"""
    if not version:
        version = get_chrome_version()
        if not version:
            version = input("Enter Chrome major version (e.g., 131): ")
    
    print(f"Downloading ChromeDriver for Chrome {version}...")
    
    # Chrome for Testing API
    base_url = f"https://edgedl.me.gvt1.com/edgedl/chrome/chrome-for-testing/{version}.0.6778.85/win64"
    chromedriver_url = f"{base_url}/chromedriver-win64.zip"
    
    try:
        print(f"Downloading from: {chromedriver_url}")
        response = requests.get(chromedriver_url, timeout=60, stream=True)
        response.raise_for_status()
        
        # Save to temp file
        zip_path = "chromedriver-temp.zip"
        with open(zip_path, 'wb') as f:
            for chunk in response.iter_content(chunk_size=8192):
                f.write(chunk)
        
        print("Extracting...")
        with zipfile.ZipFile(zip_path, 'r') as zip_ref:
            zip_ref.extractall(".")
        
        # Find chromedriver.exe in extracted folder
        extracted_dir = f"chromedriver-win64"
        chromedriver_exe = os.path.join(extracted_dir, "chromedriver.exe")
        
        if os.path.exists(chromedriver_exe):
            # Move to project root
            project_root = Path(__file__).parent.parent
            target_path = project_root / "chromedriver.exe"
            shutil.move(chromedriver_exe, target_path)
            print(f"✓ ChromeDriver installed to: {target_path}")
            
            # Cleanup
            shutil.rmtree(extracted_dir, ignore_errors=True)
            os.remove(zip_path)
            
            return str(target_path)
        else:
            print("✗ ChromeDriver.exe not found in extracted files")
            return None
            
    except Exception as e:
        print(f"✗ Error downloading ChromeDriver: {e}")
        print("\nManual download instructions:")
        print("1. Visit: https://googlechromelabs.github.io/chrome-for-testing/")
        print("2. Download chromedriver-win64.zip for your Chrome version")
        print("3. Extract chromedriver.exe")
        print("4. Place in project root: nuxt-naive-project\\chromedriver.exe")
        return None

if __name__ == "__main__":
    print("ChromeDriver Download Helper")
    print("=" * 40)
    download_chromedriver()


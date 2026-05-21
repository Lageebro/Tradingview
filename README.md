# TradeX Live - TradingView Mobile Dashboard (iPhone 6 Optimized)

A highly responsive, premium-designed, real-time trading dashboard optimized specifically for viewports like the **iPhone 6 (375x667)**. Built with modern, glassmorphic slate dark aesthetics, it offers live charts, quick switches, and search tools.

---

## Key Features

1. **Vibrant & Smooth Interface**: Sleek carbon dark theme, glassmorphic tabs, glowing pulse indicators, and fluid CSS kinetic-overflow pilling.
2. **Standard Live Tickers**: Top horizontal scrolling bar featuring real-time data for major assets (BTC, ETH, EURUSD, GBPUSD, Apple, Tesla).
3. **Advanced TradingView Charting**: Live interactive Japanese candlesticks, custom timeframes, and built-in indicators (pre-configured with Relative Strength Index - RSI).
4. **App-style Bottom Navigation**: Quick tabs to toggle active categories:
   - **Crypto**: BTC/USDT, ETH/USDT, SOL/USDT, BNB/USDT, DOGE/USDT, XRP/USDT, ADA/USDT.
   - **Forex**: EUR/USD, GBP/USD, USD/JPY, AUD/USD, USD/CAD, USD/CHF, GBP/JPY.
   - **Stocks**: AAPL, TSLA, NVDA, MSFT, AMZN, META, GOOGL.
5. **Dynamic Search Modal**: A slide-up card to type in and load any TradingView ticker instantly (e.g., standard symbols or exchange-qualified symbols like `BINANCE:SOLUSDT` or `NASDAQ:NVDA`), plus popular quick-chips for quick mobile selection.

---

## How to Run & Connect Live on Your iPhone 6

To view the site directly on your physical iPhone 6, both your PC and your iPhone 6 must be connected to the **same local Wi-Fi network**.

### Step 1: Start a Local Web Server on Your PC

Open a terminal (PowerShell or CMD) in this directory and launch a lightweight web server:

* **Option A: Using Python (Recommended & Built-in)**
  ```bash
  python -m http.server 8000
  ```
  *(or `py -m http.server 8000` if standard python triggers an error)*

* **Option B: Using Node.js / NPM**
  ```bash
  npx http-server -p 8000
  ```

### Step 2: Find Your PC's Local IP Address

1. Open a new terminal on your PC.
2. Run the network configuration command:
   ```bash
   ipconfig
   ```
3. Look for your active network connection (e.g., *Wireless LAN adapter Wi-Fi* or *Ethernet adapter*).
4. Note your **IPv4 Address** (it usually looks like `192.168.1.XX` or `10.0.0.XX`).

### Step 3: Load It on Your iPhone 6

1. Unlock your iPhone 6 and open **Safari**.
2. Type your PC's IP address and port `8000` into the address bar. For example, if your PC's IP is `192.168.1.15`, type:
   ```text
   http://192.168.1.15:8000
   ```
3. **Enjoy Live Chart Tracking!** You can tap the browser's "Share" button and select **"Add to Home Screen"** to save it as a native full-screen trading app!

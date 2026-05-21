// Predefined categorized symbols for rapid-fire switching
const symbolsData = {
  crypto: [
    { id: "BINANCE:BTCUSDT", label: "BTC/USDT" },
    { id: "BINANCE:ETHUSDT", label: "ETH/USDT" },
    { id: "BINANCE:SOLUSDT", label: "SOL/USDT" },
    { id: "BINANCE:BNBUSDT", label: "BNB/USDT" },
    { id: "BINANCE:DOGEUSDT", label: "DOGE/USDT" },
    { id: "BINANCE:XRPUSDT", label: "XRP/USDT" },
    { id: "BINANCE:ADAUSDT", label: "ADA/USDT" }
  ],
  forex: [
    { id: "FX:EURUSD", label: "EUR/USD" },
    { id: "FX:GBPUSD", label: "GBP/USD" },
    { id: "FX:USDJPY", label: "USD/JPY" },
    { id: "FX:AUDUSD", label: "AUD/USD" },
    { id: "FX:USDCAD", label: "USD/CAD" },
    { id: "FX:USDCHF", label: "USD/CHF" },
    { id: "FX:GBPJPY", label: "GBP/JPY" }
  ],
  stocks: [
    { id: "NASDAQ:AAPL", label: "AAPL (Apple)" },
    { id: "NASDAQ:TSLA", label: "TSLA (Tesla)" },
    { id: "NASDAQ:NVDA", label: "NVDA (Nvidia)" },
    { id: "NASDAQ:MSFT", label: "MSFT (Microsoft)" },
    { id: "NASDAQ:AMZN", label: "AMZN (Amazon)" },
    { id: "NASDAQ:META", label: "META (Meta)" },
    { id: "NASDAQ:GOOGL", label: "GOOGL (Google)" }
  ]
};

// Global states
let activeCategory = "crypto";
let currentSymbol = "BINANCE:BTCUSDT";
let tvWidget = null;

// Document Elements
const pillsScrollContainer = document.getElementById("pillsScrollContainer");
const searchModal = document.getElementById("searchModal");
const openSearchBtn = document.getElementById("openSearchBtn");
const closeSearchBtn = document.getElementById("closeSearchBtn");
const searchForm = document.getElementById("searchForm");
const symbolInput = document.getElementById("symbolInput");
const categoryTabs = document.querySelectorAll(".cat-tab:not(.search-trigger-btn)");
const choiceChips = document.querySelectorAll(".choice-chip");

/**
 * Initializes or updates the live TradingView widget.
 * Destroys existing iframe bindings and updates dynamically with standard fallbacks.
 * @param {string} symbol - TradingView-compliant qualified symbol (e.g. BINANCE:BTCUSDT)
 */
function updateChart(symbol) {
  currentSymbol = symbol;
  
  // Show premium spinner overlay during rebuild transition
  const chartWrapper = document.getElementById("tradingview_chart");
  chartWrapper.innerHTML = `
    <div class="chart-loading">
      <div class="spinner"></div>
      <p>Syncing ${symbol.split(':').pop() || symbol} Live...</p>
    </div>
  `;

  // Brief timeout to ensure older browsers (iPhone 6 / Safari) yield the layout thread
  setTimeout(() => {
    try {
      if (typeof TradingView === "undefined") {
        chartWrapper.innerHTML = `
          <div class="chart-loading" style="padding: 20px; text-align: center;">
            <p style="color: #ff3b30; font-weight: 600; margin-bottom: 8px;">Network Connection Lost</p>
            <p style="font-size: 11px;">Could not connect to TradingView core libraries. Please verify internet access.</p>
          </div>
        `;
        return;
      }

      // Initialize the advanced real-time chart widget with optimized mobile configurations
      tvWidget = new TradingView.widget({
        "autosize": true,
        "symbol": symbol,
        "interval": "60", // 1 Hour interval matches mobile display perfectly
        "timezone": "Etc/UTC",
        "theme": "dark",
        "style": "1", // Traditional Japanese Candlesticks
        "locale": "en",
        "toolbar_bg": "#080b11",
        "enable_publishing": false,
        "hide_side_toolbar": true, // Hide side bar to maximize critical chart viewport space on iPhone 6
        "allow_symbol_change": false, // Handled exclusively via our clean custom bottom dock
        "container_id": "tradingview_chart",
        "studies": [
          "RSI@tv-basicstudies" // Default indicators can be pre-configured
        ],
        "disabled_features": [
          "header_symbol_search",
          "header_compare",
          "left_toolbar",
          "timeframes_toolbar"
        ],
        "enabled_features": [
          "hide_left_toolbar_by_default"
        ]
      });
    } catch (error) {
      console.error("TradingView Widget initialization error: ", error);
    }
  }, 200);
}

/**
 * Renders the horizontal pills list in the dock based on active category
 */
function renderPills() {
  pillsScrollContainer.innerHTML = "";
  const currentPills = symbolsData[activeCategory];

  currentPills.forEach(item => {
    const pill = document.createElement("button");
    pill.classList.add("pill");
    pill.innerText = item.label;
    
    // Check if this pill is currently loaded
    if (currentSymbol === item.id) {
      pill.classList.add("active");
    }

    pill.addEventListener("click", () => {
      // Toggle active states on siblings
      document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      
      // Update chart
      updateChart(item.id);
    });

    pillsScrollContainer.appendChild(pill);
  });
  
  // Center active element in mobile horizontal scrollbar if needed
  const activePill = pillsScrollContainer.querySelector(".pill.active");
  if (activePill) {
    setTimeout(() => {
      activePill.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }, 100);
  }
}

/**
 * Sets the active category in the dock
 * @param {string} category - "crypto" | "forex" | "stocks"
 */
function setCategory(category) {
  if (activeCategory === category) return;
  activeCategory = category;
  
  // Update categories navigation tab active classes
  categoryTabs.forEach(tab => {
    if (tab.dataset.category === category) {
      tab.classList.add("active");
    } else {
      tab.classList.remove("active");
    }
  });

  // Re-render sub pills
  renderPills();
  
  // Auto load first ticker in this category to feel snappy
  const defaultTicker = symbolsData[category][0].id;
  updateChart(defaultTicker);
}

// Attach category tab switch listeners
categoryTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    setCategory(tab.dataset.category);
  });
});

// Modal toggle functions
function openSearch() {
  searchModal.classList.add("active");
  // Timeout for auto-focus animation behavior
  setTimeout(() => {
    symbolInput.focus();
  }, 150);
}

function closeSearch() {
  searchModal.classList.remove("active");
  symbolInput.value = "";
  symbolInput.blur();
}

openSearchBtn.addEventListener("click", openSearch);
closeSearchBtn.addEventListener("click", closeSearch);

// Close modal if background overlay is clicked
searchModal.addEventListener("click", (e) => {
  if (e.target === searchModal) {
    closeSearch();
  }
});

// Load Custom Symbol from Form Input
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  let query = symbolInput.value.trim().toUpperCase();
  
  if (!query) return;

  // Normalization logic: if user searches for popular symbols like 'BTCUSD' or 'EURUSD', 
  // we check if they exist in pre-defined exchanges to make searching friction-free on mobile.
  let formattedSymbol = query;
  if (!query.includes(":")) {
    // Basic heuristics to match query to premium feeds
    if (query.endsWith("USDT") || query === "BTC" || query === "ETH" || query === "SOL" || query === "DOGE") {
      const standardCryptoSymbol = query === "BTC" ? "BTCUSDT" : (query === "ETH" ? "ETHUSDT" : (query === "SOL" ? "SOLUSDT" : query));
      formattedSymbol = `BINANCE:${standardCryptoSymbol}`;
    } else if (query.length === 6 && (query.startsWith("EUR") || query.startsWith("GBP") || query.startsWith("USD") || query.endsWith("USD"))) {
      formattedSymbol = `FX:${query}`;
    } else if (query === "GOLD" || query === "XAUUSD") {
      formattedSymbol = "TVC:GOLD";
    } else {
      // Default fallback to general NASDAQ index for letters or standard search
      formattedSymbol = `NASDAQ:${query}`;
    }
  }

  // Clear dock highlights since this is a custom external search
  document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
  
  updateChart(formattedSymbol);
  closeSearch();
});

// Choice Chips (Pre-defined searches) in the search overlay modal
choiceChips.forEach(chip => {
  chip.addEventListener("click", () => {
    const symbol = chip.dataset.symbol;
    document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
    updateChart(symbol);
    closeSearch();
  });
});

// App Entry Point Setup
document.addEventListener("DOMContentLoaded", () => {
  // Setup the starting pills
  renderPills();
  // Initialize standard landing chart (BTCUSDT)
  updateChart(currentSymbol);
});

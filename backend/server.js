const express = require("express");
const cors = require("cors");
const yahooFinance = require("yahoo-finance2").default;

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/stock/:symbol", async (req, res) => {
  try {
    const symbol = req.params.symbol.toUpperCase();

    const quote = await yahooFinance.quote(symbol);

    res.json({
      symbol: quote.symbol,
      name: quote.shortName,
      price: quote.regularMarketPrice,
      change: quote.regularMarketChange,
      changePercent: quote.regularMarketChangePercent,
      high: quote.regularMarketDayHigh,
      low: quote.regularMarketDayLow,
      volume: quote.regularMarketVolume
    });
  } catch (error) {
    res.status(500).json({ message: "Stock data not found" });
  }
});

app.get("/api/history/:symbol", async (req, res) => {
  try {
    const symbol = req.params.symbol.toUpperCase();

    const result = await yahooFinance.historical(symbol, {
      period1: "2024-01-01",
      interval: "1d"
    });

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "History data not found" });
  }
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
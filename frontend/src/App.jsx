import { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";
import "./App.css";

function App() {
  const [symbol, setSymbol] = useState("AAPL");
  const [input, setInput] = useState("AAPL");
  const [stock, setStock] = useState(null);
  const [history, setHistory] = useState([]);

  const fetchStock = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/stock/${symbol}`);
      setStock(res.data);
    } catch {
      alert("Stock not found");
    }
  };

  const fetchHistory = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/history/${symbol}`);
      const chartData = res.data.slice(-30).map((item) => ({
        date: item.date.substring(0, 10),
        price: item.close
      }));
      setHistory(chartData);
    } catch {
      console.log("History error");
    }
  };

  useEffect(() => {
    fetchStock();
    fetchHistory();

    const interval = setInterval(() => {
      fetchStock();
    }, 10000);

    return () => clearInterval(interval);
  }, [symbol]);

  const searchStock = () => {
    setSymbol(input.toUpperCase());
  };

  return (
    <div className="container">
      <h1>Real-Time Stock Dashboard</h1>

      <div className="search-box">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter stock symbol ex: AAPL"
        />
        <button onClick={searchStock}>Search</button>
      </div>

      {stock && (
        <div className="card">
          <h2>{stock.name} ({stock.symbol})</h2>
          <h1>${stock.price}</h1>

          <p className={stock.change >= 0 ? "green" : "red"}>
            Change: {stock.change?.toFixed(2)} 
            ({stock.changePercent?.toFixed(2)}%)
          </p>

          <div className="grid">
            <p>High: ${stock.high}</p>
            <p>Low: ${stock.low}</p>
            <p>Volume: {stock.volume}</p>
          </div>
        </div>
      )}

      <div className="chart-card">
        <h2>Last 30 Days Price Chart</h2>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={history}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="price" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default App;
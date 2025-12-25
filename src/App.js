import React, { useState, useEffect } from 'react';
import { Search, TrendingUp, TrendingDown, RefreshCw, AlertCircle } from 'lucide-react';

const StockDashboard = () => {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [lastUpdated, setLastUpdated] = useState(null);

  // Popular stocks to track
  const DEFAULT_SYMBOLS = ['AAPL', 'GOOGL', 'MSFT', 'AMZN', 'TSLA', 'META', 'NVDA', 'NFLX'];

  const fetchStockData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Using Finnhub API (free tier)
      const API_KEY = process.env.REACT_APP_FINNHUB_API_KEY || 'ctbc5c9r01qnfu8djfi0ctbc5c9r01qnfu8djfig';
      const stockPromises = DEFAULT_SYMBOLS.map(async (symbol) => {
        const quoteResponse = await fetch(
          `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${API_KEY}`
        );
        const quoteData = await quoteResponse.json();
        
        return {
          symbol,
          price: quoteData.c || 0,
          change: quoteData.d || 0,
          changePercent: quoteData.dp || 0,
          high: quoteData.h || 0,
          low: quoteData.l || 0,
          open: quoteData.o || 0,
          previousClose: quoteData.pc || 0,
        };
      });

      const stockData = await Promise.all(stockPromises);
      setStocks(stockData);
      setLastUpdated(new Date());
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch stock data. Please try again.');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStockData();
    // Refresh every 60 seconds
    const interval = setInterval(fetchStockData, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedStocks = React.useMemo(() => {
    let sortableStocks = [...stocks];
    
    if (searchTerm) {
      sortableStocks = sortableStocks.filter(stock =>
        stock.symbol.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (sortConfig.key) {
      sortableStocks.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return sortableStocks;
  }, [stocks, sortConfig, searchTerm]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  const formatPercent = (percent) => {
    return `${percent >= 0 ? '+' : ''}${percent.toFixed(2)}%`;
  };

  if (loading && stocks.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="w-12 h-12 text-blue-400 animate-spin mx-auto mb-4" />
          <p className="text-slate-300 text-lg">Loading stock data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
            <TrendingUp className="w-10 h-10 text-blue-400" />
            Stock Price Dashboard
          </h1>
          <p className="text-slate-400">Real-time market data and insights</p>
          {lastUpdated && (
            <p className="text-slate-500 text-sm mt-1">
              Last updated: {lastUpdated.toLocaleTimeString()}
            </p>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 bg-red-900/20 border border-red-500/50 rounded-lg p-4 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
            <p className="text-red-300">{error}</p>
          </div>
        )}

        {/* Controls */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search stocks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button
            onClick={fetchStockData}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 disabled:cursor-not-allowed text-white rounded-lg flex items-center gap-2 justify-center transition-colors"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>

        {/* Stock Table */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-800 border-b border-slate-700">
                  <th 
                    onClick={() => handleSort('symbol')}
                    className="px-6 py-4 text-left text-sm font-semibold text-slate-300 cursor-pointer hover:text-white transition-colors"
                  >
                    Symbol
                  </th>
                  <th 
                    onClick={() => handleSort('price')}
                    className="px-6 py-4 text-right text-sm font-semibold text-slate-300 cursor-pointer hover:text-white transition-colors"
                  >
                    Price
                  </th>
                  <th 
                    onClick={() => handleSort('change')}
                    className="px-6 py-4 text-right text-sm font-semibold text-slate-300 cursor-pointer hover:text-white transition-colors"
                  >
                    Change
                  </th>
                  <th 
                    onClick={() => handleSort('changePercent')}
                    className="px-6 py-4 text-right text-sm font-semibold text-slate-300 cursor-pointer hover:text-white transition-colors"
                  >
                    % Change
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-300">
                    Day Range
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedStocks.map((stock) => (
                  <tr
                    key={stock.symbol}
                    className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <span className="text-white font-semibold text-lg">
                        {stock.symbol}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right text-white font-medium">
                      {formatPrice(stock.price)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className={`flex items-center justify-end gap-1 ${
                        stock.change >= 0 ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {stock.change >= 0 ? (
                          <TrendingUp className="w-4 h-4" />
                        ) : (
                          <TrendingDown className="w-4 h-4" />
                        )}
                        {formatPrice(Math.abs(stock.change))}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${
                        stock.changePercent >= 0
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-red-500/20 text-red-400'
                      }`}>
                        {formatPercent(stock.changePercent)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right text-slate-400 text-sm">
                      {formatPrice(stock.low)} - {formatPrice(stock.high)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {sortedStocks.length === 0 && !loading && (
          <div className="text-center py-12 text-slate-400">
            No stocks found matching your search.
          </div>
        )}

        {/* Footer */}
        <div className="mt-8 text-center text-slate-500 text-sm">
          <p>Data provided by Finnhub API • Refreshes every 60 seconds</p>
          <p className="mt-1">Built with React + Tailwind CSS for ValueGlance</p>
        </div>
      </div>
    </div>
  );
};

export default StockDashboard;
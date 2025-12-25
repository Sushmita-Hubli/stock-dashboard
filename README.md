# Stock Price Dashboard 📈

A real-time stock market dashboard built with React and Tailwind CSS, displaying live stock data for major tech companies.

## 🚀 Live Demo

**Deployed App:** https://stock-dashboard-eight-blue.vercel.app/

## ✨ Features

### Core Features
- **Real-time Stock Data** - Fetches live market data from Finnhub API
- **Interactive Table** - Displays stock symbol, price, change, % change, and day range
- **Responsive Design** - Fully responsive layout optimized for desktop and mobile
- **Tailwind CSS Styling** - Modern, clean UI with gradient backgrounds

### Additional Features
- **Search Functionality** - Filter stocks by symbol
- **Sortable Columns** - Click any column header to sort data
- **Auto-Refresh** - Automatically updates every 60 seconds
- **Manual Refresh** - Refresh button for on-demand updates
- **Loading States** - Animated spinner during data fetch
- **Error Handling** - Clear error messages if API fails
- **Visual Indicators** - Color-coded gains (green) and losses (red) with trending arrows
- **Last Updated Timestamp** - Shows when data was last refreshed

## 🛠️ Tech Stack

- **Frontend:** React
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **API:** Finnhub Stock API
- **Deployment:** Vercel

## 🚀 Getting Started

### Prerequisites
- Node.js installed on your machine
- A free Finnhub API key (get one at [finnhub.io](https://finnhub.io/register))

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Sushmita-Hubli/stock-dashboard.git
cd stock-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory and add your API key:
REACT_APP_FINNHUB_API_KEY=your_api_key_here

4. Start the development server:
```bash
npm start
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🌐 Deployment

This project is deployed on Vercel. To deploy your own instance:

1. Push your code to GitHub
2. Import the project in Vercel
3. Add `REACT_APP_FINNHUB_API_KEY` as an environment variable in Vercel settings
4. Click Deploy!

## 🎨 Design Highlights

- **Dark Theme** - Modern, professional aesthetic that's easy on the eyes
- **Color Coding** - Instant visual feedback with green for gains and red for losses
- **Auto-refresh** - Data stays current without manual intervention
- **Responsive Layout** - Seamless experience across all device sizes
- **Smooth Animations** - Polished UI with loading states and transitions

## 🔑 Environment Variables

| Variable | Description |
|----------|-------------|
| `REACT_APP_FINNHUB_API_KEY` | Your Finnhub API key for fetching stock data |

## 📝 Available Scripts

In the project directory, you can run:

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner

## 👤 Author

**Sushmita Hubli**
- GitHub: [@Sushmita-Hubli](https://github.com/Sushmita-Hubli)

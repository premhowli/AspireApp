# Aspire App JSON Server

This is a JSON Server setup for the Aspire App, providing a mock backend API for development and testing.

## Setup

1. Install dependencies:
```bash
npm run server:install
```

2. Start the server:
```bash
npm run server:dev
```

## API Endpoints

### Cards
- `GET /api/cards` - List all cards
- `POST /api/cards` - Create a new card
- `PATCH /api/cards/:id/toggle-freeze` - Toggle card freeze status
- `GET /api/cards/:id/stats` - Get card statistics

### Transactions
- `GET /api/transactions` - List all transactions
- `POST /api/transactions` - Create a new transaction

### Spending Limits
- `GET /api/spendingLimits` - List spending limits
- `POST /api/spendingLimits` - Create spending limit

### Top-up History
- `GET /api/topUpHistory` - List top-up history
- `POST /api/topUpHistory` - Record top-up

## Development

The server runs on `http://localhost:3001` with the following features:

- **CORS enabled** for cross-origin requests
- **Custom middleware** for better API handling
- **Real-time updates** with file watching
- **Custom endpoints** for specific business logic
- **500ms delay** in dev mode to simulate network latency

## Database

The database is stored in `db.json` and includes:

- Sample cards with realistic data
- Transaction history
- Spending limits configuration
- Top-up history

## Production

For production, replace the `BASE_URL` in the API client with your actual backend URL.

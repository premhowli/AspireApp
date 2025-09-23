const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

// Custom middleware for CORS and logging
server.use(middlewares);
server.use(jsonServer.bodyParser);

// CORS middleware
server.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Custom endpoint for toggling card freeze
server.patch('/api/cards/:id/toggle-freeze', (req, res) => {
  const { id } = req.params;
  const db = router.db;
  const card = db.get('cards').find({ id }).value();
  
  if (!card) {
    return res.status(404).json({ error: 'Card not found' });
  }
  
  const updatedCard = { ...card, isFrozen: !card.isFrozen, updatedAt: new Date().toISOString() };
  db.get('cards').find({ id }).assign(updatedCard).write();
  
  res.json(updatedCard);
});

// Custom endpoint for card statistics
server.get('/api/cards/:id/stats', (req, res) => {
  const { id } = req.params;
  const db = router.db;
  const card = db.get('cards').find({ id }).value();
  
  if (!card) {
    return res.status(404).json({ error: 'Card not found' });
  }
  
  const transactions = db.get('transactions').filter({ cardId: id }).value();
  const totalSpent = transactions.reduce((sum, t) => sum + t.amount, 0);
  const thisMonth = new Date().toISOString().substring(0, 7);
  const monthlySpent = transactions
    .filter(t => t.date.startsWith(thisMonth))
    .reduce((sum, t) => sum + t.amount, 0);
  
  res.json({
    cardId: id,
    totalSpent,
    monthlySpent,
    transactionCount: transactions.length,
    isFrozen: card.isFrozen
  });
});

// Simple test endpoint
server.get('/api/test', (req, res) => {
  res.json({ 
    message: 'Server is working!', 
    timestamp: new Date().toISOString(),
    url: req.url,
    method: req.method
  });
});

// Custom routes for better API structure (must be after custom endpoints)
server.use('/api', router);

const PORT = process.env.PORT || 3001;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`JSON Server is running on http://localhost:${PORT}`);
  console.log(`API available at http://localhost:${PORT}/api`);
  console.log(`Database: db.json`);
});

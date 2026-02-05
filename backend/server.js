const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { connectDB } = require('./config/db');

// Import services
const BlockchainService = require('./services/blockchainService');
// Other services would be imported here

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize services
async function initializeServices() {
  try {
    // Connect to database
    await connectDB();
    
    // Initialize blockchain service
    const blockchainService = new BlockchainService();
    await blockchainService.initialize();
    console.log('✓ Blockchain service initialized');
    
    // Store service instances in app locals for use in routes
    app.locals.blockchainService = blockchainService;
    
    // Other service initializations would go here
    
  } catch (error) {
    console.error('Failed to initialize services:', error);
    process.exit(1);
  }
}

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/blood-packets', require('./routes/bloodPackets'));
app.use('/api/hospitals', require('./routes/hospitals'));
app.use('/api/appointments', require('./routes/appointments'));
app.use('/api/emergency', require('./routes/emergency'));
app.use('/api/blockchain', require('./routes/blockchain'));
app.use('/api/iot', require('./routes/iot'));
app.use('/api/ai', require('./routes/ai'));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    services: {
      blockchain: app.locals.blockchainService ? 'connected' : 'disconnected'
    }
  });
});

// Initialize services and start server
initializeServices().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/api/health`);
  });
}).catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});

import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import { getDishes, getDishById, updateDishStatus } from './database.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// CORS setup
app.use(cors({
  origin: '*', // For development flexibility
  methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE'],
  credentials: true
}));

app.use(express.json());

// Create HTTP server
const httpServer = createServer(app);

// Initialize Socket.io with CORS allowed
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE']
  }
});

// Socket.io connection handler
io.on('connection', (socket) => {
  console.log(`🔌 Client connected: ${socket.id}`);
  
  socket.on('disconnect', () => {
    console.log(`🔌 Client disconnected: ${socket.id}`);
  });
});

// REST APIs
// 1. Fetch all dishes
app.get('/api/dishes', async (req, res) => {
  try {
    const dishes = await getDishes();
    res.json(dishes);
  } catch (error) {
    console.error('❌ Error fetching dishes:', error);
    res.status(500).json({ error: 'Failed to retrieve dishes from the database.' });
  }
});

// Helper function to handle status updates and broadcast events
async function handleStatusUpdate(req, res, source = 'user') {
  const { id } = req.params;
  
  try {
    const dish = await getDishById(id);
    if (!dish) {
      return res.status(404).json({ error: `Dish with ID ${id} not found.` });
    }
    
    // Toggle the status
    const nextStatus = !dish.isPublished;
    const success = await updateDishStatus(id, nextStatus);
    
    if (success) {
      const updatedDish = { ...dish, isPublished: nextStatus };
      console.log(`📢 Dish updated [id=${id}, nextStatus=${nextStatus}, source=${source}]`);
      
      // Emit real-time event to all connected sockets
      io.emit('dish_updated', {
        dish: updatedDish,
        source: source // 'user' or 'backend'
      });
      
      return res.json(updatedDish);
    } else {
      return res.status(500).json({ error: 'Failed to update dish status in the database.' });
    }
  } catch (error) {
    console.error('❌ Error updating dish status:', error);
    res.status(500).json({ error: 'Server error encountered during update.' });
  }
}

// 2. Toggle published status (User Action from Dashboard)
app.patch('/api/dishes/:id/toggle', async (req, res) => {
  await handleStatusUpdate(req, res, 'user');
});

// 3. Admin / Backend Simulation Toggle (Simulating direct backend changes)
app.post('/api/admin/dishes/:id/toggle', async (req, res) => {
  await handleStatusUpdate(req, res, 'backend');
});

// Start listening
httpServer.listen(PORT, () => {
  console.log(`🚀 DishHub API Server listening on port ${PORT}`);
  console.log(`📡 WebSocket server initialized and waiting for clients`);
});

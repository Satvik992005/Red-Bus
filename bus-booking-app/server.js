const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { createServer } = require('http');
const { Server } = require('socket.io');
require('dotenv').config();

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }
});

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

const busSchema = new mongoose.Schema({
  name: String,
  from: String,
  to: String,
  departure: String,
  arrival: String,
  price: Number,
  seats: Number
});

const bookingSchema = new mongoose.Schema({
  busId: mongoose.Schema.Types.ObjectId,
  passengerName: String,
  email: String,
  phone: String,
  seats: Number,
  totalPrice: Number,
  bookingDate: { type: Date, default: Date.now }
});

const Bus = mongoose.model('Bus', busSchema);
const Booking = mongoose.model('Booking', bookingSchema);

app.get('/api/buses', async (req, res) => {
  const { from, to } = req.query;
  const buses = await Bus.find({ from, to });
  res.json(buses);
});

app.post('/api/booking', async (req, res) => {
  const booking = new Booking(req.body);
  await booking.save();
  
  const updatedBus = await Bus.findByIdAndUpdate(
    req.body.busId, 
    { $inc: { seats: -req.body.seats } },
    { new: true }
  );
  
  // Real-time update to all clients
  io.emit('seatUpdate', {
    busId: req.body.busId,
    availableSeats: updatedBus.seats,
    booking: {
      id: booking._id,
      passengerName: booking.passengerName,
      seats: booking.seats
    }
  });
  
  res.json({ success: true, bookingId: booking._id });
});

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  
  socket.on('joinRoute', (route) => {
    socket.join(`${route.from}-${route.to}`);
  });
  
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
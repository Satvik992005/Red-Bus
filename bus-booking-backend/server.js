const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { createServer } = require('http');
const { Server } = require('socket.io');
require('dotenv').config();

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

app.use(cors({ origin: "*" }));
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB Atlas'))
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

const busSchema = new mongoose.Schema({
  name: String,
  from: String,
  to: String,
  departure: String,
  arrival: String,
  price: Number,
  seats: Number,
  busType: String,
  operator: String,
  amenities: [String]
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

const flightSchema = new mongoose.Schema({
  airline: String,
  flightNumber: String,
  from: String,
  to: String,
  departure: String,
  arrival: String,
  price: Number,
  seats: Number,
  flightClass: String,
  duration: String,
  amenities: [String]
});

const Bus = mongoose.model('Bus', busSchema);
const Booking = mongoose.model('Booking', bookingSchema);
const Flight = mongoose.model('Flight', flightSchema);

app.get('/api/buses', async (req, res) => {
  const { from, to } = req.query;
  try {
    const buses = await Bus.find({ from, to });
    res.json(buses);
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.get('/api/flights', async (req, res) => {
  const { from, to } = req.query;
  try {
    const flights = await Flight.find({ from, to });
    res.json(flights);
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.post('/api/flight-booking', async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();
    
    const updatedFlight = await Flight.findByIdAndUpdate(
      req.body.flightId,
      { $inc: { seats: -req.body.seats } },
      { new: true }
    );
    
    io.emit('flightSeatUpdate', {
      flightId: req.body.flightId,
      availableSeats: updatedFlight.seats,
      booking: {
        id: booking._id,
        passengerName: booking.passengerName,
        seats: booking.seats
      }
    });
    
    res.json({ success: true, bookingId: booking._id });
  } catch (error) {
    res.status(500).json({ error: 'Booking failed' });
  }
});

app.post('/api/booking', async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();
    
    const updatedBus = await Bus.findByIdAndUpdate(
      req.body.busId, 
      { $inc: { seats: -req.body.seats } },
      { new: true }
    );
    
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
  } catch (error) {
    res.status(500).json({ error: 'Booking failed' });
  }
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

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Backend server running on port ${PORT}`));
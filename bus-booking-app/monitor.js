const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI);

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

// Monitor database changes
const changeStream = Booking.watch();
changeStream.on('change', (change) => {
  console.log('Real-time booking update:', {
    operation: change.operationType,
    timestamp: new Date(),
    data: change.fullDocument
  });
});

console.log('Database monitor started - watching for real-time changes...');
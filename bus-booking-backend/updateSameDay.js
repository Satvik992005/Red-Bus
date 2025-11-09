const mongoose = require('mongoose');
require('dotenv').config();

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

const Bus = mongoose.model('Bus', busSchema);

async function updateToSameDay() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    
    const buses = await Bus.find({ arrival: { $regex: '\\+1' } });
    console.log(`Found ${buses.length} buses with next day arrival`);
    
    for (let bus of buses) {
      bus.arrival = bus.arrival.replace('+1', '');
      await bus.save();
    }
    
    console.log('All buses updated to same-day arrival');
    process.exit();
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

updateToSameDay();

const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI);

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

const Flight = mongoose.model('Flight', flightSchema);

const flights = [
  // Delhi to Dubai - 10 flights
  { airline: 'Air India', flightNumber: 'AI995', from: 'Delhi', to: 'Dubai', departure: '02:00', arrival: '04:30', price: 12500, seats: 180, flightClass: 'Economy', duration: '3h 30m', amenities: ['Meals', 'Entertainment', 'WiFi'] },
  { airline: 'Emirates', flightNumber: 'EK512', from: 'Delhi', to: 'Dubai', departure: '04:15', arrival: '06:45', price: 18000, seats: 220, flightClass: 'Business', duration: '3h 30m', amenities: ['Premium Meals', 'Lounge Access', 'WiFi', 'Flat Bed'] },
  { airline: 'IndiGo', flightNumber: '6E1135', from: 'Delhi', to: 'Dubai', departure: '08:30', arrival: '11:00', price: 11000, seats: 186, flightClass: 'Economy', duration: '3h 30m', amenities: ['Snacks', 'Entertainment'] },
  { airline: 'SpiceJet', flightNumber: 'SG17', from: 'Delhi', to: 'Dubai', departure: '10:45', arrival: '13:15', price: 10500, seats: 189, flightClass: 'Economy', duration: '3h 30m', amenities: ['Meals', 'Entertainment'] },
  { airline: 'Air India Express', flightNumber: 'IX355', from: 'Delhi', to: 'Dubai', departure: '14:20', arrival: '16:50', price: 9800, seats: 174, flightClass: 'Economy', duration: '3h 30m', amenities: ['Snacks', 'Water'] },
  { airline: 'Emirates', flightNumber: 'EK514', from: 'Delhi', to: 'Dubai', departure: '16:30', arrival: '19:00', price: 19500, seats: 220, flightClass: 'Business', duration: '3h 30m', amenities: ['Gourmet Meals', 'Lounge', 'WiFi', 'Flat Bed'] },
  { airline: 'Vistara', flightNumber: 'UK201', from: 'Delhi', to: 'Dubai', departure: '19:00', arrival: '21:30', price: 13500, seats: 164, flightClass: 'Premium Economy', duration: '3h 30m', amenities: ['Premium Meals', 'Extra Legroom', 'WiFi'] },
  { airline: 'Air Arabia', flightNumber: 'G8091', from: 'Delhi', to: 'Dubai', departure: '21:15', arrival: '23:45', price: 9200, seats: 168, flightClass: 'Economy', duration: '3h 30m', amenities: ['Snacks', 'Entertainment'] },
  { airline: 'FlyDubai', flightNumber: 'FZ431', from: 'Delhi', to: 'Dubai', departure: '23:30', arrival: '02:00', price: 10800, seats: 176, flightClass: 'Economy', duration: '3h 30m', amenities: ['Meals', 'Entertainment'] },
  { airline: 'Air India', flightNumber: 'AI997', from: 'Delhi', to: 'Dubai', departure: '06:45', arrival: '09:15', price: 14000, seats: 180, flightClass: 'Premium Economy', duration: '3h 30m', amenities: ['Premium Meals', 'Extra Space', 'WiFi'] },

  // Delhi to Mumbai - 10 flights
  { airline: 'Air India', flightNumber: 'AI805', from: 'Delhi', to: 'Mumbai', departure: '06:00', arrival: '08:15', price: 4500, seats: 180, flightClass: 'Economy', duration: '2h 15m', amenities: ['Meals', 'Entertainment'] },
  { airline: 'IndiGo', flightNumber: '6E2134', from: 'Delhi', to: 'Mumbai', departure: '08:30', arrival: '10:45', price: 3800, seats: 186, flightClass: 'Economy', duration: '2h 15m', amenities: ['Snacks', 'Water'] },
  { airline: 'Vistara', flightNumber: 'UK955', from: 'Delhi', to: 'Mumbai', departure: '10:15', arrival: '12:30', price: 5200, seats: 164, flightClass: 'Premium Economy', duration: '2h 15m', amenities: ['Premium Meals', 'Extra Legroom', 'WiFi'] },
  { airline: 'SpiceJet', flightNumber: 'SG8709', from: 'Delhi', to: 'Mumbai', departure: '12:45', arrival: '15:00', price: 3500, seats: 189, flightClass: 'Economy', duration: '2h 15m', amenities: ['Snacks', 'Entertainment'] },
  { airline: 'Air India', flightNumber: 'AI807', from: 'Delhi', to: 'Mumbai', departure: '15:00', arrival: '17:15', price: 6500, seats: 180, flightClass: 'Business', duration: '2h 15m', amenities: ['Gourmet Meals', 'Lounge Access', 'WiFi', 'Flat Bed'] },
  { airline: 'GoAir', flightNumber: 'G8201', from: 'Delhi', to: 'Mumbai', departure: '17:30', arrival: '19:45', price: 3600, seats: 180, flightClass: 'Economy', duration: '2h 15m', amenities: ['Snacks', 'Water'] },
  { airline: 'Vistara', flightNumber: 'UK957', from: 'Delhi', to: 'Mumbai', departure: '19:15', arrival: '21:30', price: 4800, seats: 164, flightClass: 'Economy', duration: '2h 15m', amenities: ['Meals', 'Entertainment', 'WiFi'] },
  { airline: 'IndiGo', flightNumber: '6E2136', from: 'Delhi', to: 'Mumbai', departure: '21:00', arrival: '23:15', price: 4200, seats: 186, flightClass: 'Economy', duration: '2h 15m', amenities: ['Snacks', 'Entertainment'] },
  { airline: 'Air India', flightNumber: 'AI809', from: 'Delhi', to: 'Mumbai', departure: '23:30', arrival: '01:45', price: 4000, seats: 180, flightClass: 'Economy', duration: '2h 15m', amenities: ['Meals', 'Entertainment'] },
  { airline: 'SpiceJet', flightNumber: 'SG8711', from: 'Delhi', to: 'Mumbai', departure: '05:30', arrival: '07:45', price: 3400, seats: 189, flightClass: 'Economy', duration: '2h 15m', amenities: ['Snacks', 'Water'] },

  // Delhi to Kolkata - 10 flights
  { airline: 'Air India', flightNumber: 'AI701', from: 'Delhi', to: 'Kolkata', departure: '06:15', arrival: '08:30', price: 4200, seats: 180, flightClass: 'Economy', duration: '2h 15m', amenities: ['Meals', 'Entertainment'] },
  { airline: 'IndiGo', flightNumber: '6E6112', from: 'Delhi', to: 'Kolkata', departure: '08:45', arrival: '11:00', price: 3600, seats: 186, flightClass: 'Economy', duration: '2h 15m', amenities: ['Snacks', 'Water'] },
  { airline: 'Vistara', flightNumber: 'UK721', from: 'Delhi', to: 'Kolkata', departure: '10:30', arrival: '12:45', price: 5000, seats: 164, flightClass: 'Premium Economy', duration: '2h 15m', amenities: ['Premium Meals', 'Extra Legroom', 'WiFi'] },
  { airline: 'SpiceJet', flightNumber: 'SG8175', from: 'Delhi', to: 'Kolkata', departure: '13:00', arrival: '15:15', price: 3300, seats: 189, flightClass: 'Economy', duration: '2h 15m', amenities: ['Snacks', 'Entertainment'] },
  { airline: 'Air India', flightNumber: 'AI703', from: 'Delhi', to: 'Kolkata', departure: '15:30', arrival: '17:45', price: 6200, seats: 180, flightClass: 'Business', duration: '2h 15m', amenities: ['Gourmet Meals', 'Lounge Access', 'WiFi', 'Flat Bed'] },
  { airline: 'GoAir', flightNumber: 'G8301', from: 'Delhi', to: 'Kolkata', departure: '17:45', arrival: '20:00', price: 3500, seats: 180, flightClass: 'Economy', duration: '2h 15m', amenities: ['Snacks', 'Water'] },
  { airline: 'Vistara', flightNumber: 'UK723', from: 'Delhi', to: 'Kolkata', departure: '19:30', arrival: '21:45', price: 4600, seats: 164, flightClass: 'Economy', duration: '2h 15m', amenities: ['Meals', 'Entertainment', 'WiFi'] },
  { airline: 'IndiGo', flightNumber: '6E6114', from: 'Delhi', to: 'Kolkata', departure: '21:15', arrival: '23:30', price: 4000, seats: 186, flightClass: 'Economy', duration: '2h 15m', amenities: ['Snacks', 'Entertainment'] },
  { airline: 'Air India', flightNumber: 'AI705', from: 'Delhi', to: 'Kolkata', departure: '23:45', arrival: '02:00', price: 3800, seats: 180, flightClass: 'Economy', duration: '2h 15m', amenities: ['Meals', 'Entertainment'] },
  { airline: 'SpiceJet', flightNumber: 'SG8177', from: 'Delhi', to: 'Kolkata', departure: '05:45', arrival: '08:00', price: 3200, seats: 189, flightClass: 'Economy', duration: '2h 15m', amenities: ['Snacks', 'Water'] }
];

async function seedFlights() {
  try {
    await Flight.deleteMany({});
    await Flight.insertMany(flights);
    console.log(`${flights.length} flights inserted successfully!`);
    process.exit();
  } catch (error) {
    console.error('Error seeding flights:', error);
    process.exit(1);
  }
}

seedFlights();

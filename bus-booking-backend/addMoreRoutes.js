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
  seats: Number,
  busType: String,
  operator: String,
  amenities: [String]
});

const Bus = mongoose.model('Bus', busSchema);

const newRoutes = [
  // Bangalore to Hyderabad - 10 buses
  { name: 'VRL Travels', from: 'Bangalore', to: 'Hyderabad', departure: '21:00', arrival: '06:00+1', price: 650, seats: 40, busType: 'Volvo AC', operator: 'Private', amenities: ['AC', 'Entertainment'] },
  { name: 'Orange Travels', from: 'Bangalore', to: 'Hyderabad', departure: '22:00', arrival: '07:00+1', price: 700, seats: 38, busType: 'Mercedes AC', operator: 'Private', amenities: ['Luxury AC', 'WiFi'] },
  { name: 'SRS Travels', from: 'Bangalore', to: 'Hyderabad', departure: '20:30', arrival: '05:30+1', price: 680, seats: 42, busType: 'AC Sleeper', operator: 'Private', amenities: ['AC Sleeper', 'Pillow'] },
  { name: 'Jabbar Travels', from: 'Bangalore', to: 'Hyderabad', departure: '21:30', arrival: '06:30+1', price: 720, seats: 36, busType: 'Scania AC', operator: 'Private', amenities: ['Premium AC'] },
  { name: 'Rajahamsa Travels', from: 'Bangalore', to: 'Hyderabad', departure: '22:30', arrival: '07:30+1', price: 690, seats: 38, busType: 'Volvo Multi-Axle', operator: 'Private', amenities: ['Premium', 'WiFi'] },
  { name: 'Garuda Plus', from: 'Bangalore', to: 'Hyderabad', departure: '20:00', arrival: '05:00+1', price: 750, seats: 34, busType: 'Premium Volvo', operator: 'Private', amenities: ['Premium', 'Meals'] },
  { name: 'Southern Express', from: 'Bangalore', to: 'Hyderabad', departure: '23:00', arrival: '08:00+1', price: 640, seats: 44, busType: 'Sleeper', operator: 'Private', amenities: ['Sleeper'] },
  { name: 'IT Express', from: 'Bangalore', to: 'Hyderabad', departure: '19:30', arrival: '04:30+1', price: 710, seats: 36, busType: 'AC Multi-Axle', operator: 'Private', amenities: ['AC', 'Charging'] },
  { name: 'Deccan Express', from: 'Bangalore', to: 'Hyderabad', departure: '21:15', arrival: '06:15+1', price: 670, seats: 40, busType: 'AC Semi Sleeper', operator: 'Private', amenities: ['Semi Sleeper'] },
  { name: 'Tech Connect', from: 'Bangalore', to: 'Hyderabad', departure: '22:45', arrival: '07:45+1', price: 660, seats: 42, busType: 'AC Seater', operator: 'Private', amenities: ['AC'] },

  // Chennai to Hyderabad - 10 buses
  { name: 'Rajahamsa Travels', from: 'Chennai', to: 'Hyderabad', departure: '20:30', arrival: '06:30+1', price: 750, seats: 38, busType: 'Volvo AC', operator: 'Private', amenities: ['Volvo AC', 'Entertainment'] },
  { name: 'Jabbar Travels', from: 'Chennai', to: 'Hyderabad', departure: '21:00', arrival: '07:00+1', price: 780, seats: 36, busType: 'Mercedes AC', operator: 'Private', amenities: ['Luxury AC', 'WiFi'] },
  { name: 'VRL Travels', from: 'Chennai', to: 'Hyderabad', departure: '22:00', arrival: '08:00+1', price: 720, seats: 40, busType: 'AC Sleeper', operator: 'Private', amenities: ['AC Sleeper'] },
  { name: 'SRS Travels', from: 'Chennai', to: 'Hyderabad', departure: '21:30', arrival: '07:30+1', price: 760, seats: 38, busType: 'Scania AC', operator: 'Private', amenities: ['Premium AC'] },
  { name: 'Orange Travels', from: 'Chennai', to: 'Hyderabad', departure: '20:00', arrival: '06:00+1', price: 800, seats: 34, busType: 'Premium Volvo', operator: 'Private', amenities: ['Premium', 'Meals'] },
  { name: 'Greenline Travels', from: 'Chennai', to: 'Hyderabad', departure: '22:30', arrival: '08:30+1', price: 740, seats: 40, busType: 'AC Semi Sleeper', operator: 'Private', amenities: ['Semi Sleeper'] },
  { name: 'Southern Star', from: 'Chennai', to: 'Hyderabad', departure: '19:30', arrival: '05:30+1', price: 790, seats: 36, busType: 'Volvo Multi-Axle', operator: 'Private', amenities: ['Volvo', 'WiFi'] },
  { name: 'Metro Connect', from: 'Chennai', to: 'Hyderabad', departure: '23:00', arrival: '09:00+1', price: 710, seats: 42, busType: 'Sleeper', operator: 'Private', amenities: ['Sleeper'] },
  { name: 'Tamil Express', from: 'Chennai', to: 'Hyderabad', departure: '21:15', arrival: '07:15+1', price: 770, seats: 38, busType: 'AC Multi-Axle', operator: 'Private', amenities: ['AC', 'Charging'] },
  { name: 'Coastal Express', from: 'Chennai', to: 'Hyderabad', departure: '22:45', arrival: '08:45+1', price: 730, seats: 40, busType: 'AC Seater', operator: 'Private', amenities: ['AC'] },

  // Mumbai to Delhi - 10 buses
  { name: 'National Travels', from: 'Mumbai', to: 'Delhi', departure: '18:00', arrival: '14:00+1', price: 1500, seats: 32, busType: 'Volvo Multi-Axle', operator: 'Private', amenities: ['Premium', 'Meals', 'Entertainment'] },
  { name: 'Highway King', from: 'Mumbai', to: 'Delhi', departure: '17:00', arrival: '13:00+1', price: 1600, seats: 30, busType: 'Mercedes Multi-Axle', operator: 'Private', amenities: ['Luxury', 'WiFi', 'Meals'] },
  { name: 'Express India', from: 'Mumbai', to: 'Delhi', departure: '19:00', arrival: '15:00+1', price: 1450, seats: 34, busType: 'Scania Multi-Axle', operator: 'Private', amenities: ['Premium AC', 'Entertainment'] },
  { name: 'Cross Country', from: 'Mumbai', to: 'Delhi', departure: '16:30', arrival: '12:30+1', price: 1550, seats: 32, busType: 'Volvo B11R', operator: 'Private', amenities: ['Luxury Sleeper', 'WiFi'] },
  { name: 'Interstate Express', from: 'Mumbai', to: 'Delhi', departure: '18:30', arrival: '14:30+1', price: 1480, seats: 36, busType: 'AC Sleeper', operator: 'Private', amenities: ['AC Sleeper', 'Meals'] },
  { name: 'Golden Quadrilateral', from: 'Mumbai', to: 'Delhi', departure: '17:30', arrival: '13:30+1', price: 1650, seats: 28, busType: 'Premium Mercedes', operator: 'Private', amenities: ['Premium', 'Entertainment', 'Meals'] },
  { name: 'Western Express', from: 'Mumbai', to: 'Delhi', departure: '19:30', arrival: '15:30+1', price: 1420, seats: 38, busType: 'Volvo AC', operator: 'Private', amenities: ['Volvo AC', 'WiFi'] },
  { name: 'Capital Connect', from: 'Mumbai', to: 'Delhi', departure: '16:00', arrival: '12:00+1', price: 1580, seats: 32, busType: 'Scania AC', operator: 'Private', amenities: ['Premium AC', 'Meals'] },
  { name: 'Mumbai Express', from: 'Mumbai', to: 'Delhi', departure: '20:00', arrival: '16:00+1', price: 1400, seats: 40, busType: 'AC Multi-Axle', operator: 'Private', amenities: ['AC', 'Entertainment'] },
  { name: 'Deccan Express', from: 'Mumbai', to: 'Delhi', departure: '15:30', arrival: '11:30+1', price: 1700, seats: 26, busType: 'Premium Volvo', operator: 'Private', amenities: ['Premium', 'WiFi', 'Meals'] },

  // Delhi to Mumbai - 10 buses
  { name: 'National Travels', from: 'Delhi', to: 'Mumbai', departure: '18:00', arrival: '14:00+1', price: 1500, seats: 32, busType: 'Volvo Multi-Axle', operator: 'Private', amenities: ['Premium', 'Meals', 'Entertainment'] },
  { name: 'Highway King', from: 'Delhi', to: 'Mumbai', departure: '17:00', arrival: '13:00+1', price: 1600, seats: 30, busType: 'Mercedes Multi-Axle', operator: 'Private', amenities: ['Luxury', 'WiFi', 'Meals'] },
  { name: 'Express India', from: 'Delhi', to: 'Mumbai', departure: '19:00', arrival: '15:00+1', price: 1450, seats: 34, busType: 'Scania Multi-Axle', operator: 'Private', amenities: ['Premium AC', 'Entertainment'] },
  { name: 'Cross Country', from: 'Delhi', to: 'Mumbai', departure: '16:30', arrival: '12:30+1', price: 1550, seats: 32, busType: 'Volvo B11R', operator: 'Private', amenities: ['Luxury Sleeper', 'WiFi'] },
  { name: 'Interstate Express', from: 'Delhi', to: 'Mumbai', departure: '18:30', arrival: '14:30+1', price: 1480, seats: 36, busType: 'AC Sleeper', operator: 'Private', amenities: ['AC Sleeper', 'Meals'] },
  { name: 'Golden Quadrilateral', from: 'Delhi', to: 'Mumbai', departure: '17:30', arrival: '13:30+1', price: 1650, seats: 28, busType: 'Premium Mercedes', operator: 'Private', amenities: ['Premium', 'Entertainment', 'Meals'] },
  { name: 'Capital Express', from: 'Delhi', to: 'Mumbai', departure: '19:30', arrival: '15:30+1', price: 1420, seats: 38, busType: 'Volvo AC', operator: 'Private', amenities: ['Volvo AC', 'WiFi'] },
  { name: 'Mumbai Connect', from: 'Delhi', to: 'Mumbai', departure: '16:00', arrival: '12:00+1', price: 1580, seats: 32, busType: 'Scania AC', operator: 'Private', amenities: ['Premium AC', 'Meals'] },
  { name: 'Delhi Express', from: 'Delhi', to: 'Mumbai', departure: '20:00', arrival: '16:00+1', price: 1400, seats: 40, busType: 'AC Multi-Axle', operator: 'Private', amenities: ['AC', 'Entertainment'] },
  { name: 'Northern Express', from: 'Delhi', to: 'Mumbai', departure: '15:30', arrival: '11:30+1', price: 1700, seats: 26, busType: 'Premium Volvo', operator: 'Private', amenities: ['Premium', 'WiFi', 'Meals'] },

  // Pune to Goa - 10 buses
  { name: 'Paulo Travels', from: 'Pune', to: 'Goa', departure: '21:00', arrival: '06:00+1', price: 550, seats: 38, busType: 'AC Sleeper', operator: 'Private', amenities: ['AC Sleeper', 'Entertainment'] },
  { name: 'Konduskar Travels', from: 'Pune', to: 'Goa', departure: '22:00', arrival: '07:00+1', price: 580, seats: 36, busType: 'Volvo AC', operator: 'Private', amenities: ['Volvo AC', 'WiFi'] },
  { name: 'Orange Travels', from: 'Pune', to: 'Goa', departure: '20:30', arrival: '05:30+1', price: 600, seats: 34, busType: 'Mercedes AC', operator: 'Private', amenities: ['Luxury AC', 'Snacks'] },
  { name: 'Neeta Travels', from: 'Pune', to: 'Goa', departure: '21:30', arrival: '06:30+1', price: 570, seats: 40, busType: 'AC Semi Sleeper', operator: 'Private', amenities: ['Semi Sleeper'] },
  { name: 'VRL Travels', from: 'Pune', to: 'Goa', departure: '22:30', arrival: '07:30+1', price: 590, seats: 38, busType: 'Scania AC', operator: 'Private', amenities: ['Premium AC'] },
  { name: 'Coastal Express', from: 'Pune', to: 'Goa', departure: '20:00', arrival: '05:00+1', price: 620, seats: 32, busType: 'Premium Volvo', operator: 'Private', amenities: ['Premium', 'Meals'] },
  { name: 'Beach Express', from: 'Pune', to: 'Goa', departure: '23:00', arrival: '08:00+1', price: 540, seats: 42, busType: 'Sleeper', operator: 'Private', amenities: ['Sleeper'] },
  { name: 'Goa Connect', from: 'Pune', to: 'Goa', departure: '19:30', arrival: '04:30+1', price: 610, seats: 36, busType: 'AC Multi-Axle', operator: 'Private', amenities: ['AC', 'WiFi'] },
  { name: 'Western Travels', from: 'Pune', to: 'Goa', departure: '21:15', arrival: '06:15+1', price: 560, seats: 40, busType: 'AC Seater', operator: 'Private', amenities: ['AC'] },
  { name: 'Holiday Express', from: 'Pune', to: 'Goa', departure: '22:45', arrival: '07:45+1', price: 580, seats: 38, busType: 'Volvo Multi-Axle', operator: 'Private', amenities: ['Volvo', 'Entertainment'] },

  // Goa to Pune - 10 buses
  { name: 'Paulo Travels', from: 'Goa', to: 'Pune', departure: '21:00', arrival: '06:00+1', price: 550, seats: 38, busType: 'AC Sleeper', operator: 'Private', amenities: ['AC Sleeper', 'Entertainment'] },
  { name: 'Konduskar Travels', from: 'Goa', to: 'Pune', departure: '22:00', arrival: '07:00+1', price: 580, seats: 36, busType: 'Volvo AC', operator: 'Private', amenities: ['Volvo AC', 'WiFi'] },
  { name: 'Orange Travels', from: 'Goa', to: 'Pune', departure: '20:30', arrival: '05:30+1', price: 600, seats: 34, busType: 'Mercedes AC', operator: 'Private', amenities: ['Luxury AC', 'Snacks'] },
  { name: 'Neeta Travels', from: 'Goa', to: 'Pune', departure: '21:30', arrival: '06:30+1', price: 570, seats: 40, busType: 'AC Semi Sleeper', operator: 'Private', amenities: ['Semi Sleeper'] },
  { name: 'VRL Travels', from: 'Goa', to: 'Pune', departure: '22:30', arrival: '07:30+1', price: 590, seats: 38, busType: 'Scania AC', operator: 'Private', amenities: ['Premium AC'] },
  { name: 'Coastal Express', from: 'Goa', to: 'Pune', departure: '20:00', arrival: '05:00+1', price: 620, seats: 32, busType: 'Premium Volvo', operator: 'Private', amenities: ['Premium', 'Meals'] },
  { name: 'Beach Return', from: 'Goa', to: 'Pune', departure: '23:00', arrival: '08:00+1', price: 540, seats: 42, busType: 'Sleeper', operator: 'Private', amenities: ['Sleeper'] },
  { name: 'Pune Connect', from: 'Goa', to: 'Pune', departure: '19:30', arrival: '04:30+1', price: 610, seats: 36, busType: 'AC Multi-Axle', operator: 'Private', amenities: ['AC', 'WiFi'] },
  { name: 'Western Travels', from: 'Goa', to: 'Pune', departure: '21:15', arrival: '06:15+1', price: 560, seats: 40, busType: 'AC Seater', operator: 'Private', amenities: ['AC'] },
  { name: 'Holiday Return', from: 'Goa', to: 'Pune', departure: '22:45', arrival: '07:45+1', price: 580, seats: 38, busType: 'Volvo Multi-Axle', operator: 'Private', amenities: ['Volvo', 'Entertainment'] },

  // Bangalore to Mysore - 10 buses
  { name: 'KSRTC Airavat', from: 'Bangalore', to: 'Mysore', departure: '07:00', arrival: '10:30', price: 220, seats: 42, busType: 'Volvo AC', operator: 'KSRTC', amenities: ['Volvo AC'] },
  { name: 'Kaveri Travels', from: 'Bangalore', to: 'Mysore', departure: '09:00', arrival: '12:30', price: 180, seats: 48, busType: 'AC Seater', operator: 'Private', amenities: ['AC'] },
  { name: 'VRL Travels', from: 'Bangalore', to: 'Mysore', departure: '11:00', arrival: '14:30', price: 200, seats: 45, busType: 'AC Semi Sleeper', operator: 'Private', amenities: ['Semi Sleeper'] },
  { name: 'SRS Travels', from: 'Bangalore', to: 'Mysore', departure: '13:00', arrival: '16:30', price: 240, seats: 40, busType: 'Mercedes AC', operator: 'Private', amenities: ['Luxury AC'] },
  { name: 'Orange Travels', from: 'Bangalore', to: 'Mysore', departure: '15:00', arrival: '18:30', price: 190, seats: 46, busType: 'AC Seater', operator: 'Private', amenities: ['AC'] },
  { name: 'KSRTC Rajahamsa', from: 'Bangalore', to: 'Mysore', departure: '17:00', arrival: '20:30', price: 250, seats: 38, busType: 'Premium Volvo', operator: 'KSRTC', amenities: ['Premium', 'WiFi'] },
  { name: 'Greenline Travels', from: 'Bangalore', to: 'Mysore', departure: '08:00', arrival: '11:30', price: 170, seats: 50, busType: 'Regular AC', operator: 'Private', amenities: ['AC'] },
  { name: 'Palace Express', from: 'Bangalore', to: 'Mysore', departure: '10:00', arrival: '13:30', price: 210, seats: 44, busType: 'AC Seater', operator: 'Private', amenities: ['AC', 'Charging'] },
  { name: 'Heritage Travels', from: 'Bangalore', to: 'Mysore', departure: '14:00', arrival: '17:30', price: 230, seats: 42, busType: 'Volvo AC', operator: 'Private', amenities: ['Volvo AC'] },
  { name: 'Royal Express', from: 'Bangalore', to: 'Mysore', departure: '16:00', arrival: '19:30', price: 200, seats: 46, busType: 'AC Semi Sleeper', operator: 'Private', amenities: ['Semi Sleeper'] }
];

async function addRoutes() {
  try {
    await Bus.insertMany(newRoutes);
    console.log(`${newRoutes.length} new buses added successfully!`);
    const total = await Bus.countDocuments();
    console.log(`Total buses in database: ${total}`);
    process.exit();
  } catch (error) {
    console.error('Error adding routes:', error);
    process.exit(1);
  }
}

addRoutes();

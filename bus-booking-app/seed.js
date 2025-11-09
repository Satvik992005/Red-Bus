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

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  bookings: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Booking' }]
});

const Bus = mongoose.model('Bus', busSchema);
const User = mongoose.model('User', userSchema);

const sampleBuses = [
  // Mumbai to Pune - 12 buses
  { name: 'Shivneri Travels', from: 'Mumbai', to: 'Pune', departure: '06:00', arrival: '09:30', price: 280, seats: 42, busType: 'AC Sleeper', operator: 'MSRTC', amenities: ['WiFi', 'Charging Point', 'Water Bottle'] },
  { name: 'VRL Travels', from: 'Mumbai', to: 'Pune', departure: '08:00', arrival: '11:30', price: 320, seats: 40, busType: 'Volvo Multi-Axle', operator: 'Private', amenities: ['AC', 'Recliner Seats', 'Entertainment'] },
  { name: 'SRS Travels', from: 'Mumbai', to: 'Pune', departure: '14:00', arrival: '17:30', price: 350, seats: 35, busType: 'Mercedes Multi-Axle', operator: 'Private', amenities: ['Luxury Seats', 'Blanket', 'Snacks'] },
  { name: 'Neeta Travels', from: 'Mumbai', to: 'Pune', departure: '10:00', arrival: '13:30', price: 300, seats: 45, busType: 'AC Seater', operator: 'Private', amenities: ['AC', 'Water Bottle'] },
  { name: 'Purple Travels', from: 'Mumbai', to: 'Pune', departure: '12:00', arrival: '15:30', price: 290, seats: 48, busType: 'Non-AC Seater', operator: 'Private', amenities: ['Basic Amenities'] },
  { name: 'Orange Travels', from: 'Mumbai', to: 'Pune', departure: '16:00', arrival: '19:30', price: 340, seats: 38, busType: 'AC Semi Sleeper', operator: 'Private', amenities: ['Semi Sleeper', 'Charging Point'] },
  { name: 'Red Bus Express', from: 'Mumbai', to: 'Pune', departure: '18:00', arrival: '21:30', price: 360, seats: 36, busType: 'Volvo AC', operator: 'Private', amenities: ['Premium AC', 'Entertainment'] },
  { name: 'Blue Line Travels', from: 'Mumbai', to: 'Pune', departure: '20:00', arrival: '23:30', price: 310, seats: 44, busType: 'Sleeper', operator: 'Private', amenities: ['Sleeper', 'Pillow'] },
  { name: 'Green Express', from: 'Mumbai', to: 'Pune', departure: '22:00', arrival: '01:30', price: 330, seats: 40, busType: 'AC Sleeper', operator: 'Private', amenities: ['AC Sleeper', 'Blanket'] },
  { name: 'Yellow Travels', from: 'Mumbai', to: 'Pune', departure: '05:00', arrival: '08:30', price: 270, seats: 50, busType: 'Regular', operator: 'Private', amenities: ['Basic Service'] },
  { name: 'Silver Line', from: 'Mumbai', to: 'Pune', departure: '07:00', arrival: '10:30', price: 380, seats: 32, busType: 'Luxury AC', operator: 'Private', amenities: ['Luxury', 'WiFi', 'Snacks'] },
  { name: 'Gold Travels', from: 'Mumbai', to: 'Pune', departure: '15:00', arrival: '18:30', price: 400, seats: 28, busType: 'Premium Volvo', operator: 'Private', amenities: ['Premium', 'Entertainment', 'Meals'] },

  // Delhi to Jaipur - 12 buses
  { name: 'RSRTC Volvo', from: 'Delhi', to: 'Jaipur', departure: '06:00', arrival: '11:30', price: 450, seats: 35, busType: 'Volvo Multi-Axle', operator: 'RSRTC', amenities: ['Premium AC', 'WiFi'] },
  { name: 'Raj Travels', from: 'Delhi', to: 'Jaipur', departure: '08:00', arrival: '13:30', price: 320, seats: 40, busType: 'AC Semi Sleeper', operator: 'Private', amenities: ['AC', 'Charging Point'] },
  { name: 'Pink City Express', from: 'Delhi', to: 'Jaipur', departure: '10:00', arrival: '15:30', price: 380, seats: 38, busType: 'AC Seater', operator: 'Private', amenities: ['AC', 'Water Bottle'] },
  { name: 'Royal Travels', from: 'Delhi', to: 'Jaipur', departure: '12:00', arrival: '17:30', price: 350, seats: 42, busType: 'Sleeper', operator: 'Private', amenities: ['Sleeper', 'Pillow'] },
  { name: 'Desert Express', from: 'Delhi', to: 'Jaipur', departure: '14:00', arrival: '19:30', price: 400, seats: 36, busType: 'Volvo AC', operator: 'Private', amenities: ['Volvo AC', 'Entertainment'] },
  { name: 'Maharaja Travels', from: 'Delhi', to: 'Jaipur', departure: '16:00', arrival: '21:30', price: 420, seats: 34, busType: 'Mercedes AC', operator: 'Private', amenities: ['Luxury AC', 'Snacks'] },
  { name: 'Heritage Express', from: 'Delhi', to: 'Jaipur', departure: '18:00', arrival: '23:30', price: 360, seats: 40, busType: 'AC Semi Sleeper', operator: 'Private', amenities: ['Semi Sleeper', 'Charging'] },
  { name: 'Rajputana Travels', from: 'Delhi', to: 'Jaipur', departure: '20:00', arrival: '01:30', price: 390, seats: 38, busType: 'AC Sleeper', operator: 'Private', amenities: ['AC Sleeper', 'Blanket'] },
  { name: 'Capital Express', from: 'Delhi', to: 'Jaipur', departure: '22:00', arrival: '03:30', price: 340, seats: 44, busType: 'Sleeper', operator: 'Private', amenities: ['Night Service'] },
  { name: 'Golden Triangle', from: 'Delhi', to: 'Jaipur', departure: '05:00', arrival: '10:30', price: 480, seats: 30, busType: 'Premium Volvo', operator: 'Private', amenities: ['Premium', 'WiFi', 'Meals'] },
  { name: 'Sunrise Travels', from: 'Delhi', to: 'Jaipur', departure: '07:00', arrival: '12:30', price: 300, seats: 48, busType: 'Regular', operator: 'Private', amenities: ['Basic Service'] },
  { name: 'Highway King', from: 'Delhi', to: 'Jaipur', departure: '15:00', arrival: '20:30', price: 460, seats: 32, busType: 'Scania Multi-Axle', operator: 'Private', amenities: ['Luxury', 'Entertainment'] },

  // Bangalore to Chennai - 12 buses
  { name: 'KPN Travels', from: 'Bangalore', to: 'Chennai', departure: '22:00', arrival: '05:00+1', price: 550, seats: 40, busType: 'Volvo Multi-Axle', operator: 'Private', amenities: ['AC Sleeper', 'Entertainment'] },
  { name: 'SRS Travels', from: 'Bangalore', to: 'Chennai', departure: '23:30', arrival: '06:30+1', price: 600, seats: 35, busType: 'Mercedes Multi-Axle', operator: 'Private', amenities: ['Luxury Sleeper', 'WiFi'] },
  { name: 'VRL Travels', from: 'Bangalore', to: 'Chennai', departure: '21:00', arrival: '04:00+1', price: 520, seats: 42, busType: 'AC Sleeper', operator: 'Private', amenities: ['AC Sleeper', 'Pillow'] },
  { name: 'Orange Travels', from: 'Bangalore', to: 'Chennai', departure: '20:30', arrival: '03:30+1', price: 580, seats: 38, busType: 'Scania AC', operator: 'Private', amenities: ['Premium AC', 'Entertainment'] },
  { name: 'Parveen Travels', from: 'Bangalore', to: 'Chennai', departure: '22:30', arrival: '05:30+1', price: 540, seats: 40, busType: 'Volvo AC', operator: 'Private', amenities: ['Volvo AC', 'Charging'] },
  { name: 'Greenline Travels', from: 'Bangalore', to: 'Chennai', departure: '21:30', arrival: '04:30+1', price: 560, seats: 36, busType: 'AC Semi Sleeper', operator: 'Private', amenities: ['Semi Sleeper', 'Water'] },
  { name: 'Southern Express', from: 'Bangalore', to: 'Chennai', departure: '23:00', arrival: '06:00+1', price: 590, seats: 34, busType: 'Mercedes AC', operator: 'Private', amenities: ['Luxury', 'Snacks'] },
  { name: 'Tech City Express', from: 'Bangalore', to: 'Chennai', departure: '20:00', arrival: '03:00+1', price: 570, seats: 38, busType: 'Volvo Multi-Axle', operator: 'Private', amenities: ['Premium', 'WiFi'] },
  { name: 'Silicon Valley', from: 'Bangalore', to: 'Chennai', departure: '19:30', arrival: '02:30+1', price: 610, seats: 32, busType: 'Premium Volvo', operator: 'Private', amenities: ['Premium', 'Entertainment', 'Meals'] },
  { name: 'Garden City Express', from: 'Bangalore', to: 'Chennai', departure: '21:45', arrival: '04:45+1', price: 530, seats: 44, busType: 'AC Sleeper', operator: 'Private', amenities: ['AC Sleeper', 'Blanket'] },
  { name: 'Coastal Express', from: 'Bangalore', to: 'Chennai', departure: '22:15', arrival: '05:15+1', price: 550, seats: 40, busType: 'Sleeper', operator: 'Private', amenities: ['Comfortable Sleeper'] },
  { name: 'Metro Connect', from: 'Bangalore', to: 'Chennai', departure: '23:45', arrival: '06:45+1', price: 580, seats: 36, busType: 'AC Multi-Axle', operator: 'Private', amenities: ['AC', 'Entertainment'] }
];

const sampleUsers = [
  { name: 'Rajesh Kumar', email: 'rajesh.kumar@email.com', phone: '+91-9876543210', bookings: [] },
  { name: 'Priya Sharma', email: 'priya.sharma@email.com', phone: '+91-9876543211', bookings: [] },
  { name: 'Amit Patel', email: 'amit.patel@email.com', phone: '+91-9876543212', bookings: [] },
  { name: 'Sneha Reddy', email: 'sneha.reddy@email.com', phone: '+91-9876543213', bookings: [] },
  { name: 'Vikram Singh', email: 'vikram.singh@email.com', phone: '+91-9876543214', bookings: [] },
  { name: 'Anita Gupta', email: 'anita.gupta@email.com', phone: '+91-9876543215', bookings: [] },
  { name: 'Suresh Nair', email: 'suresh.nair@email.com', phone: '+91-9876543216', bookings: [] },
  { name: 'Kavya Iyer', email: 'kavya.iyer@email.com', phone: '+91-9876543217', bookings: [] },
  { name: 'Rohit Agarwal', email: 'rohit.agarwal@email.com', phone: '+91-9876543218', bookings: [] },
  { name: 'Deepika Joshi', email: 'deepika.joshi@email.com', phone: '+91-9876543219', bookings: [] }
];

async function seedData() {
  await Bus.deleteMany({});
  await User.deleteMany({});
  await Bus.insertMany(sampleBuses);
  await User.insertMany(sampleUsers);
  console.log(`${sampleBuses.length} buses and ${sampleUsers.length} users inserted`);
  process.exit();
}

seedData();
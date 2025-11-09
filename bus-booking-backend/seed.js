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
  { name: 'Metro Connect', from: 'Bangalore', to: 'Chennai', departure: '23:45', arrival: '06:45+1', price: 580, seats: 36, busType: 'AC Multi-Axle', operator: 'Private', amenities: ['AC', 'Entertainment'] },

  // Mumbai to Bangalore - 10 buses
  { name: 'Orange Travels', from: 'Mumbai', to: 'Bangalore', departure: '20:00', arrival: '12:00+1', price: 1200, seats: 38, busType: 'Scania Multi-Axle', operator: 'Private', amenities: ['Sleeper', 'GPS Tracking', 'CCTV'] },
  { name: 'Kallada Travels', from: 'Mumbai', to: 'Bangalore', departure: '19:30', arrival: '11:30+1', price: 1150, seats: 40, busType: 'Volvo B11R', operator: 'Private', amenities: ['AC Sleeper', 'Reading Light', 'Safety Belt'] },
  { name: 'VRL Travels', from: 'Mumbai', to: 'Bangalore', departure: '18:00', arrival: '10:00+1', price: 1100, seats: 42, busType: 'AC Sleeper', operator: 'Private', amenities: ['AC Sleeper', 'Entertainment'] },
  { name: 'SRS Travels', from: 'Mumbai', to: 'Bangalore', departure: '21:00', arrival: '13:00+1', price: 1250, seats: 36, busType: 'Mercedes Multi-Axle', operator: 'Private', amenities: ['Luxury Sleeper', 'WiFi'] },
  { name: 'National Travels', from: 'Mumbai', to: 'Bangalore', departure: '19:00', arrival: '11:00+1', price: 1180, seats: 38, busType: 'Volvo Multi-Axle', operator: 'Private', amenities: ['Premium AC', 'Meals'] },
  { name: 'Interstate Express', from: 'Mumbai', to: 'Bangalore', departure: '20:30', arrival: '12:30+1', price: 1220, seats: 34, busType: 'Scania AC', operator: 'Private', amenities: ['Luxury', 'Entertainment'] },
  { name: 'Highway King', from: 'Mumbai', to: 'Bangalore', departure: '18:30', arrival: '10:30+1', price: 1300, seats: 32, busType: 'Premium Mercedes', operator: 'Private', amenities: ['Premium', 'WiFi', 'Meals'] },
  { name: 'Cross Country', from: 'Mumbai', to: 'Bangalore', departure: '21:30', arrival: '13:30+1', price: 1160, seats: 40, busType: 'AC Sleeper', operator: 'Private', amenities: ['AC Sleeper', 'Charging'] },
  { name: 'Western Express', from: 'Mumbai', to: 'Bangalore', departure: '17:30', arrival: '09:30+1', price: 1280, seats: 36, busType: 'Volvo B9R', operator: 'Private', amenities: ['Premium Volvo', 'Entertainment'] },
  { name: 'Deccan Express', from: 'Mumbai', to: 'Bangalore', departure: '22:00', arrival: '14:00+1', price: 1140, seats: 44, busType: 'Sleeper', operator: 'Private', amenities: ['Comfortable Sleeper'] },

  // Chennai to Bangalore - 10 buses
  { name: 'Parveen Travels', from: 'Chennai', to: 'Bangalore', departure: '22:00', arrival: '05:00+1', price: 580, seats: 40, busType: 'AC Sleeper', operator: 'Private', amenities: ['Premium Service'] },
  { name: 'KPN Travels', from: 'Chennai', to: 'Bangalore', departure: '21:30', arrival: '04:30+1', price: 560, seats: 42, busType: 'Volvo AC', operator: 'Private', amenities: ['Volvo AC', 'Entertainment'] },
  { name: 'SRS Travels', from: 'Chennai', to: 'Bangalore', departure: '23:00', arrival: '06:00+1', price: 600, seats: 36, busType: 'Mercedes AC', operator: 'Private', amenities: ['Luxury AC', 'WiFi'] },
  { name: 'VRL Travels', from: 'Chennai', to: 'Bangalore', departure: '20:30', arrival: '03:30+1', price: 540, seats: 44, busType: 'AC Sleeper', operator: 'Private', amenities: ['AC Sleeper', 'Pillow'] },
  { name: 'Greenline Travels', from: 'Chennai', to: 'Bangalore', departure: '22:30', arrival: '05:30+1', price: 570, seats: 38, busType: 'AC Semi Sleeper', operator: 'Private', amenities: ['Semi Sleeper', 'Charging'] },
  { name: 'Tamil Express', from: 'Chennai', to: 'Bangalore', departure: '21:00', arrival: '04:00+1', price: 590, seats: 36, busType: 'Scania AC', operator: 'Private', amenities: ['Premium AC', 'Snacks'] },
  { name: 'Metro Connect', from: 'Chennai', to: 'Bangalore', departure: '23:30', arrival: '06:30+1', price: 550, seats: 40, busType: 'Volvo Multi-Axle', operator: 'Private', amenities: ['Volvo', 'Entertainment'] },
  { name: 'Southern Star', from: 'Chennai', to: 'Bangalore', departure: '20:00', arrival: '03:00+1', price: 610, seats: 34, busType: 'Premium Mercedes', operator: 'Private', amenities: ['Premium', 'WiFi', 'Meals'] },
  { name: 'IT Corridor', from: 'Chennai', to: 'Bangalore', departure: '22:15', arrival: '05:15+1', price: 580, seats: 38, busType: 'AC Sleeper', operator: 'Private', amenities: ['AC Sleeper', 'Blanket'] },
  { name: 'Tech Express', from: 'Chennai', to: 'Bangalore', departure: '21:45', arrival: '04:45+1', price: 560, seats: 42, busType: 'AC Multi-Axle', operator: 'Private', amenities: ['AC', 'Charging'] },

  // Delhi to Agra - 10 buses
  { name: 'Taj Express', from: 'Delhi', to: 'Agra', departure: '06:00', arrival: '10:00', price: 250, seats: 45, busType: 'AC Seater', operator: 'UPSRTC', amenities: ['AC', 'Comfortable Seats'] },
  { name: 'Volvo AC', from: 'Delhi', to: 'Agra', departure: '15:00', arrival: '19:00', price: 380, seats: 32, busType: 'Volvo B7R', operator: 'Private', amenities: ['Luxury AC', 'Recliner'] },
  { name: 'Heritage Express', from: 'Delhi', to: 'Agra', departure: '08:00', arrival: '12:00', price: 280, seats: 40, busType: 'AC Seater', operator: 'Private', amenities: ['AC', 'Water Bottle'] },
  { name: 'Mughal Express', from: 'Delhi', to: 'Agra', departure: '10:00', arrival: '14:00', price: 300, seats: 38, busType: 'AC Semi Sleeper', operator: 'Private', amenities: ['Semi Sleeper', 'Charging'] },
  { name: 'Golden Triangle', from: 'Delhi', to: 'Agra', departure: '12:00', arrival: '16:00', price: 320, seats: 36, busType: 'Volvo AC', operator: 'Private', amenities: ['Volvo AC', 'Entertainment'] },
  { name: 'Wonder Express', from: 'Delhi', to: 'Agra', departure: '14:00', arrival: '18:00', price: 290, seats: 42, busType: 'AC Seater', operator: 'Private', amenities: ['AC', 'Snacks'] },
  { name: 'Monument Express', from: 'Delhi', to: 'Agra', departure: '16:00', arrival: '20:00', price: 350, seats: 34, busType: 'Mercedes AC', operator: 'Private', amenities: ['Luxury AC', 'WiFi'] },
  { name: 'Tourist Special', from: 'Delhi', to: 'Agra', departure: '07:00', arrival: '11:00', price: 270, seats: 48, busType: 'Regular AC', operator: 'Private', amenities: ['AC', 'Basic Service'] },
  { name: 'Capital Express', from: 'Delhi', to: 'Agra', departure: '18:00', arrival: '22:00', price: 330, seats: 36, busType: 'AC Semi Sleeper', operator: 'Private', amenities: ['Semi Sleeper', 'Pillow'] },
  { name: 'Yamuna Express', from: 'Delhi', to: 'Agra', departure: '09:00', arrival: '13:00', price: 310, seats: 40, busType: 'AC Seater', operator: 'Private', amenities: ['AC', 'Comfortable Seats'] },

  // Hyderabad to Bangalore - 10 buses
  { name: 'Jabbar Travels', from: 'Hyderabad', to: 'Bangalore', departure: '21:00', arrival: '06:00+1', price: 680, seats: 40, busType: 'AC Sleeper', operator: 'Private', amenities: ['Premium Sleeper'] },
  { name: 'VRL Travels', from: 'Hyderabad', to: 'Bangalore', departure: '22:00', arrival: '07:00+1', price: 650, seats: 42, busType: 'Volvo AC', operator: 'Private', amenities: ['Volvo AC', 'Entertainment'] },
  { name: 'Orange Travels', from: 'Hyderabad', to: 'Bangalore', departure: '20:30', arrival: '05:30+1', price: 700, seats: 38, busType: 'Mercedes AC', operator: 'Private', amenities: ['Luxury AC', 'WiFi'] },
  { name: 'SRS Travels', from: 'Hyderabad', to: 'Bangalore', departure: '21:30', arrival: '06:30+1', price: 670, seats: 40, busType: 'AC Sleeper', operator: 'Private', amenities: ['AC Sleeper', 'Pillow'] },
  { name: 'Rajahamsa Travels', from: 'Hyderabad', to: 'Bangalore', departure: '22:30', arrival: '07:30+1', price: 690, seats: 36, busType: 'Scania AC', operator: 'Private', amenities: ['Premium AC', 'Snacks'] },
  { name: 'Garuda Travels', from: 'Hyderabad', to: 'Bangalore', departure: '20:00', arrival: '05:00+1', price: 720, seats: 34, busType: 'Premium Volvo', operator: 'Private', amenities: ['Premium', 'Entertainment', 'Meals'] },
  { name: 'Deccan Express', from: 'Hyderabad', to: 'Bangalore', departure: '23:00', arrival: '08:00+1', price: 640, seats: 44, busType: 'Sleeper', operator: 'Private', amenities: ['Comfortable Sleeper'] },
  { name: 'IT Express', from: 'Hyderabad', to: 'Bangalore', departure: '19:30', arrival: '04:30+1', price: 710, seats: 36, busType: 'AC Multi-Axle', operator: 'Private', amenities: ['AC', 'Charging'] },
  { name: 'Cyberabad Express', from: 'Hyderabad', to: 'Bangalore', departure: '21:15', arrival: '06:15+1', price: 680, seats: 38, busType: 'Volvo Multi-Axle', operator: 'Private', amenities: ['Volvo', 'WiFi'] },
  { name: 'Southern Connect', from: 'Hyderabad', to: 'Bangalore', departure: '22:45', arrival: '07:45+1', price: 660, seats: 40, busType: 'AC Sleeper', operator: 'Private', amenities: ['AC Sleeper', 'Blanket'] },

  // Mumbai to Goa - 10 buses
  { name: 'Paulo Travels', from: 'Mumbai', to: 'Goa', departure: '22:00', arrival: '08:00+1', price: 800, seats: 45, busType: 'AC Sleeper', operator: 'Private', amenities: ['AC Sleeper', 'Entertainment'] },
  { name: 'Konduskar Travels', from: 'Mumbai', to: 'Goa', departure: '21:30', arrival: '07:30+1', price: 750, seats: 42, busType: 'Sleeper', operator: 'Private', amenities: ['Sleeper', 'Pillow'] },
  { name: 'Goa Express', from: 'Mumbai', to: 'Goa', departure: '20:00', arrival: '06:00+1', price: 850, seats: 38, busType: 'Volvo AC', operator: 'Private', amenities: ['Volvo AC', 'WiFi'] },
  { name: 'Beach Express', from: 'Mumbai', to: 'Goa', departure: '23:00', arrival: '09:00+1', price: 780, seats: 40, busType: 'AC Semi Sleeper', operator: 'Private', amenities: ['Semi Sleeper', 'Charging'] },
  { name: 'Coastal Travels', from: 'Mumbai', to: 'Goa', departure: '19:30', arrival: '05:30+1', price: 900, seats: 35, busType: 'Mercedes AC', operator: 'Private', amenities: ['Luxury AC', 'Snacks'] },
  { name: 'Sunset Express', from: 'Mumbai', to: 'Goa', departure: '21:00', arrival: '07:00+1', price: 820, seats: 40, busType: 'AC Sleeper', operator: 'Private', amenities: ['AC Sleeper', 'Blanket'] },
  { name: 'Paradise Travels', from: 'Mumbai', to: 'Goa', departure: '22:30', arrival: '08:30+1', price: 770, seats: 44, busType: 'Sleeper', operator: 'Private', amenities: ['Comfortable Sleeper'] },
  { name: 'Holiday Express', from: 'Mumbai', to: 'Goa', departure: '20:30', arrival: '06:30+1', price: 950, seats: 32, busType: 'Premium Volvo', operator: 'Private', amenities: ['Premium', 'Entertainment', 'Meals'] },
  { name: 'Goan Travels', from: 'Mumbai', to: 'Goa', departure: '23:30', arrival: '09:30+1', price: 790, seats: 40, busType: 'AC Multi-Axle', operator: 'Private', amenities: ['AC', 'WiFi'] },
  { name: 'Western Express', from: 'Mumbai', to: 'Goa', departure: '19:00', arrival: '05:00+1', price: 880, seats: 36, busType: 'Scania AC', operator: 'Private', amenities: ['Premium AC', 'Entertainment'] },

  // Pune to Mumbai - 10 buses
  { name: 'Neeta Travels', from: 'Pune', to: 'Mumbai', departure: '06:00', arrival: '09:30', price: 280, seats: 42, busType: 'AC Seater', operator: 'Private', amenities: ['AC', 'Comfortable Seats'] },
  { name: 'Shivneri Express', from: 'Pune', to: 'Mumbai', departure: '08:00', arrival: '11:30', price: 300, seats: 40, busType: 'Volvo AC', operator: 'MSRTC', amenities: ['Volvo AC', 'Entertainment'] },
  { name: 'Purple Express', from: 'Pune', to: 'Mumbai', departure: '10:00', arrival: '13:30', price: 320, seats: 38, busType: 'AC Semi Sleeper', operator: 'Private', amenities: ['Semi Sleeper', 'Charging'] },
  { name: 'Metro Connect', from: 'Pune', to: 'Mumbai', departure: '12:00', arrival: '15:30', price: 290, seats: 44, busType: 'AC Seater', operator: 'Private', amenities: ['AC', 'Water Bottle'] },
  { name: 'Highway King', from: 'Pune', to: 'Mumbai', departure: '14:00', arrival: '17:30', price: 350, seats: 36, busType: 'Mercedes AC', operator: 'Private', amenities: ['Luxury AC', 'WiFi'] },
  { name: 'Express Travels', from: 'Pune', to: 'Mumbai', departure: '16:00', arrival: '19:30', price: 310, seats: 40, busType: 'AC Seater', operator: 'Private', amenities: ['AC', 'Snacks'] },
  { name: 'City Link', from: 'Pune', to: 'Mumbai', departure: '18:00', arrival: '21:30', price: 330, seats: 38, busType: 'Volvo Multi-Axle', operator: 'Private', amenities: ['Premium AC', 'Entertainment'] },
  { name: 'Fast Track', from: 'Pune', to: 'Mumbai', departure: '20:00', arrival: '23:30', price: 340, seats: 35, busType: 'AC Semi Sleeper', operator: 'Private', amenities: ['Semi Sleeper', 'Pillow'] },
  { name: 'Night Express', from: 'Pune', to: 'Mumbai', departure: '22:00', arrival: '01:30+1', price: 360, seats: 34, busType: 'AC Sleeper', operator: 'Private', amenities: ['AC Sleeper', 'Blanket'] },
  { name: 'Premium Connect', from: 'Pune', to: 'Mumbai', departure: '07:00', arrival: '10:30', price: 380, seats: 30, busType: 'Premium Volvo', operator: 'Private', amenities: ['Premium', 'WiFi', 'Meals'] },

  // Pune to Bangalore - 10 buses
  { name: 'VRL Travels', from: 'Pune', to: 'Bangalore', departure: '19:00', arrival: '09:00+1', price: 850, seats: 40, busType: 'AC Sleeper', operator: 'Private', amenities: ['AC Sleeper', 'Entertainment'] },
  { name: 'SRS Travels', from: 'Pune', to: 'Bangalore', departure: '20:00', arrival: '10:00+1', price: 900, seats: 38, busType: 'Volvo AC', operator: 'Private', amenities: ['Volvo AC', 'WiFi'] },
  { name: 'Orange Travels', from: 'Pune', to: 'Bangalore', departure: '18:30', arrival: '08:30+1', price: 880, seats: 40, busType: 'AC Sleeper', operator: 'Private', amenities: ['AC Sleeper', 'Pillow'] },
  { name: 'Southern Express', from: 'Pune', to: 'Bangalore', departure: '21:00', arrival: '11:00+1', price: 920, seats: 36, busType: 'Mercedes AC', operator: 'Private', amenities: ['Luxury AC', 'Snacks'] },
  { name: 'Deccan Express', from: 'Pune', to: 'Bangalore', departure: '19:30', arrival: '09:30+1', price: 870, seats: 42, busType: 'AC Semi Sleeper', operator: 'Private', amenities: ['Semi Sleeper', 'Charging'] },
  { name: 'Tech City Express', from: 'Pune', to: 'Bangalore', departure: '20:30', arrival: '10:30+1', price: 950, seats: 34, busType: 'Scania AC', operator: 'Private', amenities: ['Premium AC', 'Entertainment'] },
  { name: 'IT Corridor', from: 'Pune', to: 'Bangalore', departure: '18:00', arrival: '08:00+1', price: 890, seats: 38, busType: 'AC Sleeper', operator: 'Private', amenities: ['AC Sleeper', 'Blanket'] },
  { name: 'Highway Express', from: 'Pune', to: 'Bangalore', departure: '22:00', arrival: '12:00+1', price: 860, seats: 40, busType: 'Sleeper', operator: 'Private', amenities: ['Comfortable Sleeper'] },
  { name: 'Premium Connect', from: 'Pune', to: 'Bangalore', departure: '17:30', arrival: '07:30+1', price: 1000, seats: 30, busType: 'Premium Volvo', operator: 'Private', amenities: ['Premium', 'WiFi', 'Meals'] },
  { name: 'Night Rider', from: 'Pune', to: 'Bangalore', departure: '21:30', arrival: '11:30+1', price: 910, seats: 36, busType: 'AC Multi-Axle', operator: 'Private', amenities: ['AC', 'Entertainment'] },

  // Jaipur to Delhi - 10 buses
  { name: 'RSRTC Volvo', from: 'Jaipur', to: 'Delhi', departure: '07:00', arrival: '12:30', price: 350, seats: 35, busType: 'Volvo AC', operator: 'RSRTC', amenities: ['Volvo AC', 'Entertainment'] },
  { name: 'Pink City Express', from: 'Jaipur', to: 'Delhi', departure: '09:00', arrival: '14:30', price: 320, seats: 40, busType: 'AC Seater', operator: 'Private', amenities: ['AC', 'Comfortable Seats'] },
  { name: 'Raj Travels', from: 'Jaipur', to: 'Delhi', departure: '11:00', arrival: '16:30', price: 340, seats: 38, busType: 'AC Semi Sleeper', operator: 'Private', amenities: ['Semi Sleeper', 'Charging'] },
  { name: 'Capital Express', from: 'Jaipur', to: 'Delhi', departure: '13:00', arrival: '18:30', price: 360, seats: 36, busType: 'Mercedes AC', operator: 'Private', amenities: ['Luxury AC', 'WiFi'] },
  { name: 'Highway King', from: 'Jaipur', to: 'Delhi', departure: '15:00', arrival: '20:30', price: 330, seats: 42, busType: 'AC Seater', operator: 'Private', amenities: ['AC', 'Water Bottle'] },
  { name: 'Royal Express', from: 'Jaipur', to: 'Delhi', departure: '17:00', arrival: '22:30', price: 380, seats: 34, busType: 'Volvo Multi-Axle', operator: 'Private', amenities: ['Premium AC', 'Snacks'] },
  { name: 'Night Express', from: 'Jaipur', to: 'Delhi', departure: '22:00', arrival: '03:30+1', price: 370, seats: 36, busType: 'AC Sleeper', operator: 'Private', amenities: ['AC Sleeper', 'Pillow'] },
  { name: 'Early Bird', from: 'Jaipur', to: 'Delhi', departure: '05:00', arrival: '10:30', price: 310, seats: 44, busType: 'Regular AC', operator: 'Private', amenities: ['AC', 'Basic Service'] },
  { name: 'Premium Connect', from: 'Jaipur', to: 'Delhi', departure: '19:00', arrival: '00:30+1', price: 400, seats: 30, busType: 'Premium Volvo', operator: 'Private', amenities: ['Premium', 'WiFi', 'Meals'] },
  { name: 'Midnight Express', from: 'Jaipur', to: 'Delhi', departure: '23:00', arrival: '04:30+1', price: 350, seats: 38, busType: 'AC Semi Sleeper', operator: 'Private', amenities: ['Semi Sleeper', 'Blanket'] },

  // Kolkata to Bhubaneswar - 10 buses
  { name: 'Shyamoli Paribahan', from: 'Kolkata', to: 'Bhubaneswar', departure: '22:00', arrival: '06:00+1', price: 450, seats: 40, busType: 'AC Sleeper', operator: 'Private', amenities: ['Odisha Route'] },
  { name: 'Royal Cruiser', from: 'Kolkata', to: 'Bhubaneswar', departure: '21:30', arrival: '05:30+1', price: 420, seats: 42, busType: 'Volvo AC', operator: 'Private', amenities: ['Volvo AC', 'Entertainment'] },
  { name: 'Eastern Express', from: 'Kolkata', to: 'Bhubaneswar', departure: '20:00', arrival: '04:00+1', price: 480, seats: 38, busType: 'Mercedes AC', operator: 'Private', amenities: ['Luxury AC', 'WiFi'] },
  { name: 'Bengal Express', from: 'Kolkata', to: 'Bhubaneswar', departure: '23:00', arrival: '07:00+1', price: 440, seats: 40, busType: 'AC Sleeper', operator: 'Private', amenities: ['AC Sleeper', 'Pillow'] },
  { name: 'Kalinga Express', from: 'Kolkata', to: 'Bhubaneswar', departure: '21:00', arrival: '05:00+1', price: 460, seats: 36, busType: 'AC Semi Sleeper', operator: 'Private', amenities: ['Semi Sleeper', 'Charging'] },
  { name: 'Coastal Express', from: 'Kolkata', to: 'Bhubaneswar', departure: '22:30', arrival: '06:30+1', price: 470, seats: 38, busType: 'Scania AC', operator: 'Private', amenities: ['Premium AC', 'Snacks'] },
  { name: 'Temple City Express', from: 'Kolkata', to: 'Bhubaneswar', departure: '20:30', arrival: '04:30+1', price: 490, seats: 34, busType: 'Premium Volvo', operator: 'Private', amenities: ['Premium', 'Entertainment', 'Meals'] },
  { name: 'Jagannath Express', from: 'Kolkata', to: 'Bhubaneswar', departure: '23:30', arrival: '07:30+1', price: 430, seats: 44, busType: 'Sleeper', operator: 'Private', amenities: ['Comfortable Sleeper'] },
  { name: 'Puri Express', from: 'Kolkata', to: 'Bhubaneswar', departure: '19:30', arrival: '03:30+1', price: 500, seats: 32, busType: 'AC Multi-Axle', operator: 'Private', amenities: ['AC', 'WiFi'] },
  { name: 'Howrah Express', from: 'Kolkata', to: 'Bhubaneswar', departure: '21:45', arrival: '05:45+1', price: 450, seats: 40, busType: 'AC Sleeper', operator: 'Private', amenities: ['AC Sleeper', 'Blanket'] },

  // Delhi to Chandigarh - 12 buses
  { name: 'Haryana Roadways', from: 'Delhi', to: 'Chandigarh', departure: '06:00', arrival: '11:00', price: 380, seats: 42, busType: 'AC Seater', operator: 'HSRTC', amenities: ['AC', 'Comfortable Seats'] },
  { name: 'Punjab Roadways', from: 'Delhi', to: 'Chandigarh', departure: '08:00', arrival: '13:00', price: 350, seats: 45, busType: 'Volvo AC', operator: 'PUNBUS', amenities: ['Volvo AC', 'Entertainment'] },
  { name: 'Sharma Travels', from: 'Delhi', to: 'Chandigarh', departure: '10:00', arrival: '15:00', price: 400, seats: 38, busType: 'AC Semi Sleeper', operator: 'Private', amenities: ['Semi Sleeper', 'Charging'] },
  { name: 'Capital Express', from: 'Delhi', to: 'Chandigarh', departure: '12:00', arrival: '17:00', price: 420, seats: 36, busType: 'Mercedes AC', operator: 'Private', amenities: ['Luxury AC', 'WiFi'] },
  { name: 'Rose City Express', from: 'Delhi', to: 'Chandigarh', departure: '14:00', arrival: '19:00', price: 390, seats: 40, busType: 'AC Seater', operator: 'Private', amenities: ['AC', 'Water Bottle'] },
  { name: 'Garden Express', from: 'Delhi', to: 'Chandigarh', departure: '16:00', arrival: '21:00', price: 410, seats: 38, busType: 'Volvo Multi-Axle', operator: 'Private', amenities: ['Premium AC', 'Snacks'] },
  { name: 'Highway King', from: 'Delhi', to: 'Chandigarh', departure: '18:00', arrival: '23:00', price: 450, seats: 34, busType: 'Scania AC', operator: 'Private', amenities: ['Luxury', 'Entertainment'] },
  { name: 'Northern Express', from: 'Delhi', to: 'Chandigarh', departure: '20:00', arrival: '01:00+1', price: 430, seats: 36, busType: 'AC Sleeper', operator: 'Private', amenities: ['AC Sleeper', 'Pillow'] },
  { name: 'City Beautiful', from: 'Delhi', to: 'Chandigarh', departure: '22:00', arrival: '03:00+1', price: 440, seats: 35, busType: 'AC Semi Sleeper', operator: 'Private', amenities: ['Semi Sleeper', 'Blanket'] },
  { name: 'Tricity Express', from: 'Delhi', to: 'Chandigarh', departure: '05:00', arrival: '10:00', price: 360, seats: 48, busType: 'Regular AC', operator: 'Private', amenities: ['AC', 'Basic Service'] },
  { name: 'Punjab Express', from: 'Delhi', to: 'Chandigarh', departure: '07:00', arrival: '12:00', price: 370, seats: 44, busType: 'AC Seater', operator: 'Private', amenities: ['AC', 'Charging Point'] },
  { name: 'Le Corbusier Express', from: 'Delhi', to: 'Chandigarh', departure: '15:00', arrival: '20:00', price: 480, seats: 30, busType: 'Premium Volvo', operator: 'Private', amenities: ['Premium', 'WiFi', 'Meals'] },

  // Chandigarh to Delhi - 12 buses
  { name: 'Haryana Roadways', from: 'Chandigarh', to: 'Delhi', departure: '06:00', arrival: '11:00', price: 380, seats: 42, busType: 'AC Seater', operator: 'HSRTC', amenities: ['AC', 'Comfortable Seats'] },
  { name: 'Punjab Roadways', from: 'Chandigarh', to: 'Delhi', departure: '08:00', arrival: '13:00', price: 350, seats: 45, busType: 'Volvo AC', operator: 'PUNBUS', amenities: ['Volvo AC', 'Entertainment'] },
  { name: 'Capital Connect', from: 'Chandigarh', to: 'Delhi', departure: '10:00', arrival: '15:00', price: 400, seats: 38, busType: 'AC Semi Sleeper', operator: 'Private', amenities: ['Semi Sleeper', 'Charging'] },
  { name: 'Metro Express', from: 'Chandigarh', to: 'Delhi', departure: '12:00', arrival: '17:00', price: 420, seats: 36, busType: 'Mercedes AC', operator: 'Private', amenities: ['Luxury AC', 'WiFi'] },
  { name: 'Delhi Express', from: 'Chandigarh', to: 'Delhi', departure: '14:00', arrival: '19:00', price: 390, seats: 40, busType: 'AC Seater', operator: 'Private', amenities: ['AC', 'Water Bottle'] },
  { name: 'NCR Express', from: 'Chandigarh', to: 'Delhi', departure: '16:00', arrival: '21:00', price: 410, seats: 38, busType: 'Volvo Multi-Axle', operator: 'Private', amenities: ['Premium AC', 'Snacks'] },
  { name: 'Highway Express', from: 'Chandigarh', to: 'Delhi', departure: '18:00', arrival: '23:00', price: 450, seats: 34, busType: 'Scania AC', operator: 'Private', amenities: ['Luxury', 'Entertainment'] },
  { name: 'Night Express', from: 'Chandigarh', to: 'Delhi', departure: '20:00', arrival: '01:00+1', price: 430, seats: 36, busType: 'AC Sleeper', operator: 'Private', amenities: ['AC Sleeper', 'Pillow'] },
  { name: 'Midnight Express', from: 'Chandigarh', to: 'Delhi', departure: '22:00', arrival: '03:00+1', price: 440, seats: 35, busType: 'AC Semi Sleeper', operator: 'Private', amenities: ['Semi Sleeper', 'Blanket'] },
  { name: 'Early Bird', from: 'Chandigarh', to: 'Delhi', departure: '05:00', arrival: '10:00', price: 360, seats: 48, busType: 'Regular AC', operator: 'Private', amenities: ['AC', 'Basic Service'] },
  { name: 'Morning Express', from: 'Chandigarh', to: 'Delhi', departure: '07:00', arrival: '12:00', price: 370, seats: 44, busType: 'AC Seater', operator: 'Private', amenities: ['AC', 'Charging Point'] },
  { name: 'Premium Connect', from: 'Chandigarh', to: 'Delhi', departure: '15:00', arrival: '20:00', price: 480, seats: 30, busType: 'Premium Volvo', operator: 'Private', amenities: ['Premium', 'WiFi', 'Meals'] }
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
  try {
    await Bus.deleteMany({});
    await User.deleteMany({});
    await Bus.insertMany(sampleBuses);
    await User.insertMany(sampleUsers);
    console.log(`${sampleBuses.length} buses and ${sampleUsers.length} users inserted`);
  } catch (error) {
    console.error('Error seeding data:', error);
  }
  process.exit();
}

seedData();
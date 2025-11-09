// Load sample data into memory when database is not available
const sampleBuses = [
  { _id: '1', name: 'Shivneri Travels', from: 'Mumbai', to: 'Pune', departure: '06:00', arrival: '09:30', price: 280, seats: 42 },
  { _id: '2', name: 'VRL Travels', from: 'Mumbai', to: 'Pune', departure: '08:00', arrival: '11:30', price: 320, seats: 40 },
  { _id: '3', name: 'SRS Travels', from: 'Mumbai', to: 'Pune', departure: '14:00', arrival: '17:30', price: 350, seats: 35 },
  { _id: '4', name: 'Orange Travels', from: 'Mumbai', to: 'Bangalore', departure: '20:00', arrival: '12:00+1', price: 1200, seats: 38 },
  { _id: '5', name: 'Kallada Travels', from: 'Mumbai', to: 'Bangalore', departure: '19:30', arrival: '11:30+1', price: 1150, seats: 40 },
  { _id: '6', name: 'Redbus Express', from: 'Delhi', to: 'Agra', departure: '06:00', arrival: '10:00', price: 250, seats: 45 },
  { _id: '7', name: 'Volvo AC', from: 'Delhi', to: 'Agra', departure: '15:00', arrival: '19:00', price: 380, seats: 32 },
  { _id: '8', name: 'Raj Travels', from: 'Delhi', to: 'Jaipur', departure: '07:00', arrival: '12:30', price: 320, seats: 40 },
  { _id: '9', name: 'RSRTC Volvo', from: 'Delhi', to: 'Jaipur', departure: '14:00', arrival: '19:30', price: 450, seats: 35 },
  { _id: '10', name: 'KPN Travels', from: 'Bangalore', to: 'Chennai', departure: '22:00', arrival: '05:00+1', price: 550, seats: 40 }
];

module.exports = sampleBuses;
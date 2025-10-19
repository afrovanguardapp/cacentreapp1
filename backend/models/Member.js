const mongoose = require('mongoose');
const memberSchema = new mongoose.Schema({
  name: String,
  email: String,
  status: { type: String, default: 'Pending' }, // Active, Pending, Suspended
  level: { type: String, default: 'O' }, // O, Bronze, Silver, G
  points: { type: Number, default: 0 },
  fines: [{ amount: Number, reason: String }],
  attendance: [{ eventId: String, date: Date }],
  qrCode: String // Will store QR URL from Google Sheets
});
module.exports = mongoose.model('Member', memberSchema);
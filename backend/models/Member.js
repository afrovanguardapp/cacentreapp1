const mongoose = require('mongoose');
const memberSchema = new mongoose.Schema({
  memberId: String, // Changed from 'id' to match Sheet
  status: { type: String, default: 'Pending' }, // Active, Pending, Suspended
  level: { type: String, default: 'O' }, // O, Bronze, Silver, G
  yearOfInduction: Number,
  afrovanguardPreMembershipFormId: String,
  title: String,
  otherTitle: String,
  nameFirst: String, // Changed from 'name' to match Name2_First
  nameLast: String, // Added for Name2_Last
  mobileLine: String,
  dateOfBirth: Date,
  project1: String,
  project2: String,
  points: { type: Number, default: 0 },
  fines: [{ amount: Number, reason: String }],
  attendance: [{ eventId: String, date: Date }],
  qrCode: String // QR image URL from Google Sheets
});
module.exports = mongoose.model('Member', memberSchema);
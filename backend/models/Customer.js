const mongoose = require('mongoose');

const CustomerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: String,
  company: String,
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // Link to owner
});

module.exports = mongoose.model('Customer', CustomerSchema);
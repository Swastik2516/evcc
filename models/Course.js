// models/Course.js
const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  cid: { type: String, required: true, unique: true }, // e.g. c123456
  code: { type: String, required: true },
  name: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Course', courseSchema);
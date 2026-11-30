// Model Program Studi untuk modul CRUD latihan mandiri.

const mongoose = require("mongoose");

const prodiSchema = new mongoose.Schema({
  nama: { type: String, required: true, trim: true },
  jenjang: { type: String, enum: ["D3", "S1", "S2"], required: true },
});

module.exports = mongoose.model("Prodi", prodiSchema);

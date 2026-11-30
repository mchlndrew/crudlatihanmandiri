const Prodi = require("../models/prodiModel");

exports.getAll = async (req, res) => {
  const data = await Prodi.find();
  res.json(data);
};

exports.create = async (req, res) => {
  const prodi = await Prodi.create(req.body);
  res.status(201).json(prodi);
};

exports.getById = async (req, res) => {
  const prodi = await Prodi.findById(req.params.id);
  if (!prodi) throw { status: 404, message: "Program studi tidak ditemukan" };
  res.json(prodi);
};

exports.update = async (req, res) => {
  const prodi = await Prodi.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!prodi) throw { status: 404, message: "Program studi tidak ditemukan" };
  res.json(prodi);
};

exports.remove = async (req, res) => {
  const prodi = await Prodi.findByIdAndDelete(req.params.id);
  if (!prodi) throw { status: 404, message: "Program studi tidak ditemukan" };
  res.status(204).send();
};

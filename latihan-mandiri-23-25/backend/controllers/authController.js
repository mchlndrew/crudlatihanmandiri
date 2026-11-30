// Mini Project - Pertemuan 13-14: Register & Login
// TODO 1: lengkapi kedua fungsi di bawah ini.

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

exports.register = async (req, res) => {
  // TODO: ambil username & password dari req.body
  // TODO: hash password dengan bcrypt.hash(password, 10)
  // TODO: simpan user baru dengan User.create({ username, password: hashed })
  // TODO: kirim res.status(201).json({ id: user._id, username: user.username })
  // (JANGAN pernah mengirim balik password, meski sudah di-hash)
  const { username, password } = req.body;
  if (!username || !password) {
    throw { status: 400, message: "Username dan password wajib diisi" };
  }
  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ username, password: hashed });
  res.status(201).json({ id: user._id, username: user.username });
  // message :"Registrasi berhasil Dibuat"
};

exports.login = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    throw { status: 400, message: "Username dan password wajib diisi" };
  }
  const user = await User.findOne({ username });
  if (!user) throw { status: 401, message: 'Username/password salah' };

  // TODO: ambil username & password dari req.body
  // TODO: cari user dengan User.findOne({ username })
  //   jika tidak ada -> throw { status: 401, message: 'Username/password salah' }
  const cocok = await bcrypt.compare(password, user.password);
  if (!cocok) throw { status: 401, message: 'Username/password salah' };

  // TODO: bandingkan password dengan bcrypt.compare(password, user.password)
  //   jika tidak cocok -> throw { status: 401, message: 'Username/password salah' }
  // TODO: buat token dengan jwt.sign({ id: user._id, username: user.username },
  //   process.env.JWT_SECRET, { expiresIn: '1h' })
  // TODO: kirim res.json({ token })
  const token = jwt.sign(
    {
      id: user._id,
      username: user.username
    },
    process.env.JWT_SECRET,
    { expiresIn: '24h' }
  );
  res.json({ token });


};

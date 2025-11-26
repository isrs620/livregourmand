const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/user');
require('dotenv').config();

exports.register = async (req, res) => {
  try {
    const { nom, email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email et mot de passe requis' });
    const exist = await User.findByEmail(email);
    if (exist) return res.status(400).json({ message: 'Email existe déjà' });
    const hash = await bcrypt.hash(password, 10);
    const { id } = await User.create({ nom, email, password_hash: hash });
    res.status(201).json({ message: 'Utilisateur créé', id });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email et mot de passe requis' });
    const user = await User.findByEmail(email);
    if (!user) return res.status(400).json({ message: 'Email ou mot de passe incorrect' });
    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) return res.status(400).json({ message: 'Email ou mot de passe incorrect' });
    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '2h' });
    res.json({ token });
  } catch (err) { res.status(500).json({ message: err.message }); }
};
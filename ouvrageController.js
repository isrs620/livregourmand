const Ouvrage = require('../models/ouvrage');
const db = require('../config/db');

exports.listPublic = async (req, res) => {
  try {
    const filters = { q: req.query.q, categorie: req.query.categorie };
    const rows = await Ouvrage.listPublic(filters);
    res.json(rows);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.getDetail = async (req, res) => {
  try {
    const id = req.params.id;
    const ouvrage = await Ouvrage.findById(id);
    if (!ouvrage) return res.status(404).json({ message: 'Ouvrage introuvable' });
    const [avis] = await db.execute('SELECT a.*, u.nom as client_nom FROM avis a JOIN users u ON a.client_id = u.id WHERE a.ouvrage_id = ? AND a.note IS NOT NULL', [id]);
    res.json({ ouvrage, avis });
  } catch (err) { res.status(500).json({ message: err.message }); }
};
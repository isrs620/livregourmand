const db = require('../config/db');

exports.addAvis = async (req, res) => {
  const clientId = req.user.id;
  const ouvrageId = req.params.id;
  const { note, commentaire } = req.body;
  try {
    const [rows] = await db.execute(`SELECT ci.* FROM commande_items ci JOIN commandes c ON ci.commande_id = c.id WHERE c.client_id = ? AND ci.ouvrage_id = ?`, [clientId, ouvrageId]);
    if (!rows.length) return res.status(403).json({ message: 'Vous devez acheter cet ouvrage avant de laisser un avis' });
    try {
      await db.execute('INSERT INTO avis (client_id, ouvrage_id, note, commentaire, date) VALUES (?, ?, ?, ?, NOW())', [clientId, ouvrageId, note, commentaire]);
      res.json({ message: 'Avis ajouté' });
    } catch (err) {
      if (err.code === 'ER_DUP_ENTRY') return res.status(400).json({ message: 'Vous avez déjà noté ce livre' });
      throw err;
    }
  } catch (err) { res.status(500).json({ message: err.message }); }
};
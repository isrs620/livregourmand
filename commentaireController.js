const db = require('../config/db');

exports.addCommentaire = async (req, res) => {
  const clientId = req.user.id;
  const ouvrageId = req.params.id;
  const { contenu } = req.body;
  try {
    await db.execute('INSERT INTO commentaires (client_id, ouvrage_id, contenu, valide) VALUES (?, ?, ?, false)', [clientId, ouvrageId, contenu]);
    res.json({ message: 'Commentaire soumis pour validation' });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.validateComment = async (req, res) => {
  const id = req.params.id;
  const editeurId = req.user.id;
  const { valide } = req.body;
  try {
    if (valide) {
      await db.execute('UPDATE commentaires SET valide = true, date_validation = NOW(), valide_par = ? WHERE id = ?', [editeurId, id]);
      return res.json({ message: 'Commentaire validé' });
    } else {
      await db.execute('DELETE FROM commentaires WHERE id = ?', [id]);
      return res.json({ message: 'Commentaire rejeté/supprimé' });
    }
  } catch (err) { res.status(500).json({ message: err.message }); }
};
const db = require('../config/db');

exports.getPanier = async (req, res) => {
  const clientId = req.user.id;
  try {
    const [pans] = await db.execute('SELECT * FROM panier WHERE client_id = ? AND actif = true', [clientId]);
    let panier;
    if (!pans[0]) {
      const [r] = await db.execute('INSERT INTO panier (client_id, actif) VALUES (?, true)', [clientId]);
      const [newP] = await db.execute('SELECT * FROM panier WHERE id = ?', [r.insertId]);
      panier = newP[0];
    } else panier = pans[0];
    const [items] = await db.execute('SELECT pi.*, o.titre FROM panier_items pi JOIN ouvrages o ON pi.ouvrage_id = o.id WHERE pi.panier_id = ?', [panier.id]);
    res.json({ panier, items });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.addItem = async (req, res) => {
  const clientId = req.user.id;
  const { ouvrage_id, quantite } = req.body;
  if (!ouvrage_id || !quantite) return res.status(400).json({ message: 'ouvrage_id et quantite requis' });
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();
    const [pans] = await conn.execute('SELECT * FROM panier WHERE client_id = ? AND actif = true FOR UPDATE', [clientId]);
    let panierId;
    if (!pans[0]) {
      const [r] = await conn.execute('INSERT INTO panier (client_id, actif) VALUES (?, true)', [clientId]);
      panierId = r.insertId;
    } else panierId = pans[0].id;
    const [os] = await conn.execute('SELECT * FROM ouvrages WHERE id = ?', [ouvrage_id]);
    if (!os[0]) { await conn.rollback(); conn.release(); return res.status(404).json({ message: 'Ouvrage introuvable' }); }
    const prix = os[0].prix;
    const [existing] = await conn.execute('SELECT * FROM panier_items WHERE panier_id = ? AND ouvrage_id = ?', [panierId, ouvrage_id]);
    if (existing[0]) {
      await conn.execute('UPDATE panier_items SET quantite = quantite + ? WHERE id = ?', [quantite, existing[0].id]);
    } else {
      await conn.execute('INSERT INTO panier_items (panier_id, ouvrage_id, quantite, prix_unitaire) VALUES (?, ?, ?, ?)', [panierId, ouvrage_id, quantite, prix]);
    }
    await conn.commit();
    conn.release();
    res.json({ message: 'Item ajouté au panier' });
  } catch (err) {
    await conn.rollback();
    conn.release();
    res.status(500).json({ message: err.message });
  }
};
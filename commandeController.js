const db = require('../config/db');

exports.createCommande = async (req, res) => {
  const clientId = req.user.id;
  const { adresse_livraison, mode_livraison, mode_paiement } = req.body;
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();
    const [pans] = await conn.execute('SELECT * FROM panier WHERE client_id = ? AND actif = true FOR UPDATE', [clientId]);
    if (!pans[0]) { await conn.rollback(); conn.release(); return res.status(400).json({ message: 'Panier vide' }); }
    const panierId = pans[0].id;
    const [items] = await conn.execute('SELECT pi.*, o.stock, o.prix, o.titre FROM panier_items pi JOIN ouvrages o ON pi.ouvrage_id = o.id WHERE pi.panier_id = ?', [panierId]);
    if (!items.length) { await conn.rollback(); conn.release(); return res.status(400).json({ message: 'Panier vide' }); }
    for (const it of items) {
      if (it.quantite > it.stock) {
        await conn.rollback();
        conn.release();
        return res.status(400).json({ message: `Stock insuffisant pour ${it.titre}` });
      }
    }
    let total = 0;
    for (const it of items) total += it.quantite * it.prix_unitaire;
    const [rCmd] = await conn.execute('INSERT INTO commandes (client_id, date, total, statut, adresse_livraison, mode_livraison, mode_paiement) VALUES (?, NOW(), ?, "payee", ?, ?, ?)', [clientId, total, adresse_livraison, mode_livraison, mode_paiement]);
    const commandeId = rCmd.insertId;
    for (const it of items) {
      await conn.execute('INSERT INTO commande_items (commande_id, ouvrage_id, quantite, prix_unitaire) VALUES (?, ?, ?, ?)', [commandeId, it.ouvrage_id, it.quantite, it.prix_unitaire]);
      await conn.execute('UPDATE ouvrages SET stock = stock - ? WHERE id = ?', [it.quantite, it.ouvrage_id]);
    }
    await conn.execute('UPDATE panier SET actif = false WHERE id = ?', [panierId]);
    await conn.commit();
    conn.release();
    res.status(201).json({ message: 'Commande créée', commandeId, total });
  } catch (err) {
    await conn.rollback();
    conn.release();
    res.status(500).json({ message: err.message });
  }
};
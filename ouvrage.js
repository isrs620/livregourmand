const db = require('../config/db');

class Ouvrage {
  static async listPublic(filters = {}) {
    let sql = 'SELECT * FROM ouvrages WHERE stock > 0';
    const params = [];
    if (filters.q) {
      sql += ' AND (titre LIKE ? OR auteur LIKE ? OR description LIKE ?)';
      params.push(`%${filters.q}%`, `%${filters.q}%`, `%${filters.q}%`);
    }
    if (filters.categorie) {
      sql += ' AND categorie_id = ?';
      params.push(filters.categorie);
    }
    const [rows] = await db.execute(sql, params);
    return rows;
  }

  static async findById(id) {
    const [rows] = await db.execute('SELECT * FROM ouvrages WHERE id = ?', [id]);
    return rows[0];
  }
}

module.exports = Ouvrage;
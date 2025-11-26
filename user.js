const db = require('../config/db');

class User {
  static async create({ nom, email, password_hash, role = 'client' }) {
    const [result] = await db.execute(
      'INSERT INTO users (nom, email, password_hash, role) VALUES (?, ?, ?, ?)',
      [nom, email, password_hash, role]
    );
    return { id: result.insertId };
  }

  static async findByEmail(email) {
    const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
  }

  static async findById(id) {
    const [rows] = await db.execute('SELECT id, nom, email, role, actif, created_at FROM users WHERE id = ?', [id]);
    return rows[0];
  }

  static async list() {
    const [rows] = await db.execute('SELECT id, nom, email, role, actif FROM users');
    return rows;
  }

  static async update(id, fields) {
    const keys = Object.keys(fields);
    if (!keys.length) return;
    const values = keys.map(k => fields[k]);
    const set = keys.map(k => `${k} = ?`).join(', ');
    await db.execute(`UPDATE users SET ${set} WHERE id = ?`, [...values, id]);
  }
}

module.exports = User;
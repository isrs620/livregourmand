const cron = require('node-cron');
const db = require('../config/db');

cron.schedule('0 3 * * *', async () => {
  try {
    const [r] = await db.execute("DELETE FROM panier WHERE actif = true AND updated_at < DATE_SUB(NOW(), INTERVAL 30 DAY)");
    console.log('Paniers supprimés:', r.affectedRows);
  } catch (err) { console.error(err); }
});

console.log('Cron loaded: cleanup paniers (runs daily at 03:00)');
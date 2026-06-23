const pool = require('./connection');

async function initDB() {
  const client = await pool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS sorteios (
        id        SERIAL PRIMARY KEY,
        numero    INTEGER NOT NULL,
        faixa_min INTEGER NOT NULL DEFAULT 1,
        faixa_max INTEGER NOT NULL DEFAULT 10000,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);
    console.log('✅ Tabela "sorteios" pronta');
  } catch (err) {
    console.error('❌ Erro ao inicializar banco:', err.message);
    throw err;
  } finally {
    client.release();
  }
}

module.exports = initDB;

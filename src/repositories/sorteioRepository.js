const pool = require('../db/connection');

async function findAll() {
  const { rows } = await pool.query(
    'SELECT * FROM sorteios ORDER BY created_at DESC'
  );
  return rows;
}

async function findById(id) {
  const { rows } = await pool.query(
    'SELECT * FROM sorteios WHERE id = $1',
    [id]
  );
  return rows[0] || null;
}

async function create({ numero, faixa_min, faixa_max }) {
  const { rows } = await pool.query(
    `INSERT INTO sorteios (numero, faixa_min, faixa_max)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [numero, faixa_min, faixa_max]
  );
  return rows[0];
}

async function remove(id) {
  const { rowCount } = await pool.query(
    'DELETE FROM sorteios WHERE id = $1',
    [id]
  );
  return rowCount > 0;
}

async function clear() {
  await pool.query('DELETE FROM sorteios');
}

module.exports = { findAll, findById, create, remove, clear };

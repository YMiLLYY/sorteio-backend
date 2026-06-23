require('dotenv').config();
const express = require('express');
const cors = require('cors');

const sorteioRoutes = require('./routes/sorteio');
const errorHandler = require('./middlewares/errorHandler');
const initDB = require('./db/init');

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json());

// Rotas
app.use('/api/sorteios', sorteioRoutes);

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Tratamento de erros (deve ser o último middleware)
app.use(errorHandler);

// Inicializa banco e sobe servidor
async function start() {
  try {
    await initDB();
    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando na porta ${PORT}`);
    });
  } catch (err) {
    console.error('Falha ao iniciar o servidor:', err.message);
    process.exit(1);
  }
}

start();

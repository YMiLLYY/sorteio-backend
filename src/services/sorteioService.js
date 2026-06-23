const repository = require('../repositories/sorteioRepository');

async function listarSorteios() {
  return repository.findAll();
}

async function buscarPorId(id) {
  const sorteio = await repository.findById(id);
  if (!sorteio) {
    const err = new Error('Sorteio não encontrado');
    err.status = 404;
    throw err;
  }
  return sorteio;
}

async function realizarSorteio({ faixa_min = 1, faixa_max = 10000 } = {}) {
  if (faixa_min < 1 || faixa_max > 10000 || faixa_min >= faixa_max) {
    const err = new Error(
      'Faixa inválida. Use valores entre 1 e 10000, com min < max.'
    );
    err.status = 400;
    throw err;
  }

  const numero =
    Math.floor(Math.random() * (faixa_max - faixa_min + 1)) + faixa_min;

  return repository.create({ numero, faixa_min, faixa_max });
}

async function removerSorteio(id) {
  const removido = await repository.remove(id);
  if (!removido) {
    const err = new Error('Sorteio não encontrado');
    err.status = 404;
    throw err;
  }
}

async function limparHistorico() {
  await repository.clear();
}

module.exports = {
  listarSorteios,
  buscarPorId,
  realizarSorteio,
  removerSorteio,
  limparHistorico,
};

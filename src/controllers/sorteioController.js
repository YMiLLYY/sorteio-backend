const service = require('../services/sorteioService');

async function listar(req, res, next) {
  try {
    const sorteios = await service.listarSorteios();
    res.json({ data: sorteios });
  } catch (err) {
    next(err);
  }
}

async function buscar(req, res, next) {
  try {
    const sorteio = await service.buscarPorId(req.params.id);
    res.json({ data: sorteio });
  } catch (err) {
    next(err);
  }
}

async function sortear(req, res, next) {
  try {
    const { faixa_min, faixa_max } = req.body;
    const sorteio = await service.realizarSorteio({ faixa_min, faixa_max });
    res.status(201).json({ data: sorteio });
  } catch (err) {
    next(err);
  }
}

async function remover(req, res, next) {
  try {
    await service.removerSorteio(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

async function limpar(req, res, next) {
  try {
    await service.limparHistorico();
    res.json({ message: 'Histórico limpo com sucesso' });
  } catch (err) {
    next(err);
  }
}

module.exports = { listar, buscar, sortear, remover, limpar };

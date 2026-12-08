const express = require("express");

const routes = express.Router();

const ProdutoController  = require("../controllers/produtocontrollers");


routes.get('/', ProdutoController.listar);
routes.get('/:id', ProdutoController.buscarPorId);
routes.post('/', ProdutoController.criar);
routes.put('/:id', ProdutoController.atualizar);
routes.delete('/:id', ProdutoController.excluir);




module.exports = routes
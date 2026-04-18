const express = require("express");
const router = express.Router();
const alunoController = require("../controllers/alunoController.js");
const verificarToken = require("../middlewares/authMiddleware.js");

// Criar aluno é público (para permitir cadastro)
router.post("/aluno", alunoController.criarAluno);

// As outras ações exigem que o usuário esteja logado (verificarToken)
router.get("/aluno", verificarToken, alunoController.obterTodosAlunos);
router.delete("/aluno/:id", verificarToken, alunoController.deletarAluno);
router.put("/aluno/:id", verificarToken, alunoController.editarAluno);

module.exports = router;
const Aluno = require("../models/aluno.js");
const bcrypt = require('bcryptjs');

const criarAluno = async (req, res) => {
  try {
    const { nome, email, senha, idade } = req.body;
    
    // Criptografia de senha
    const salt = await bcrypt.genSalt(10);
    const senhaCriptografada = await bcrypt.hash(senha, salt);

    const novoAluno = new Aluno({ nome, email, senha: senhaCriptografada, idade });
    await novoAluno.save();

    res.status(201).json({ message: "Aluno criado com sucesso!", aluno: novoAluno });
  } catch (error) {
    res.status(500).json({ message: "Erro ao criar aluno", error: error.message });
  }
};

const obterTodosAlunos = async (req, res) => {
  try {
    const alunos = await Aluno.find().populate('perfil');
    res.status(200).json(alunos);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar alunos", error: error.message });
  }
};

const deletarAluno = async (req, res) => {
  try {
    const { id } = req.params;
    const aluno = await Aluno.findByIdAndDelete(id);
    if (!aluno) return res.status(404).json({ message: 'Aluno não encontrado!' });
    res.status(200).json({ message: 'Aluno removido com sucesso!' });
  } catch (error) {
    res.status(500).json({ message: "Erro ao deletar aluno", error: error.message });
  }
};

const editarAluno = async (req, res) => {
  try {
    const { id } = req.params;
    const { nome, idade } = req.body;
    const aluno = await Aluno.findByIdAndUpdate(id, { nome, idade }, { new: true });
    if (!aluno) return res.status(404).json({ message: 'Aluno não encontrado!' });
    res.status(200).json({ message: 'Aluno atualizado!', aluno });
  } catch (error) {
    res.status(500).json({ message: "Erro ao atualizar", error: error.message });
  }
};

module.exports = { criarAluno, obterTodosAlunos, deletarAluno, editarAluno };
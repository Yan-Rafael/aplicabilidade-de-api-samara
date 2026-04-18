const Aluno = require('../models/aluno');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const SECRET = "CHAVE_SECRETA_AVALIACAO";

const login = async (req, res) => {
  try {
    const { email, senha } = req.body;
    
    const aluno = await Aluno.findOne({ email });
    if (!aluno) return res.status(404).json({ message: "Usuário não encontrado!" });

    const senhaValida = await bcrypt.compare(senha, aluno.senha);
    if (!senhaValida) return res.status(401).json({ message: "Senha inválida!" });

    const token = jwt.sign({ id: aluno._id }, SECRET, { expiresIn: '1h' });
    res.status(200).json({ message: "Login efetuado com sucesso", token });
  } catch (error) {
    res.status(500).json({ message: "Erro no servidor", error: error.message });
  }
};

module.exports = { login };
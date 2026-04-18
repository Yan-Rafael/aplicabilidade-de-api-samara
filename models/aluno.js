const mongoose = require("mongoose");

let alunoSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  email: { type: String, required: true, unique: true }, // Obrigatório para o login
  senha: { type: String, required: true }, // Obrigatório para o login
  idade: { type: Number, required: true, min: 15, max: 99 },
  perfil: { type: mongoose.Schema.Types.ObjectId, ref: "Perfil" }, // Relacionamento 1:1
});

module.exports = mongoose.model("Aluno", alunoSchema);
const jwt = require('jsonwebtoken');
const SECRET = "CHAVE_SECRETA_AVALIACAO";

const verificarToken = (req, res, next) => {
  const token = req.headers['authorization'];

  if (!token) {
    return res.status(403).json({ message: "Nenhum token fornecido. Acesso negado." });
  }

  // Remove a palavra "Bearer " do token
  const tokenLimpo = token.split(' ')[1];

  jwt.verify(tokenLimpo, SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: "Token inválido ou expirado." });
    }
    req.userId = decoded.id; // Guarda o ID do utilizador para usar nas rotas
    next(); // Permite que a requisição continue
  });
};

module.exports = verificarToken;
const express = require('express');
const db = require('./database/db'); 

// Importação das rotas
const authRoutes = require('./routes/authRoutes');
const alunoRoutes = require('./routes/alunoRoutes');
// Importe as outras rotas aqui depois...

const app = express();
app.use(express.json());

// Configuração das rotas
app.use('/api', authRoutes);
app.use('/api', alunoRoutes);
// Adicione as outras aqui depois...

const PORT = 3000;
app.listen(PORT, () => {
  console.log(` Servidor rodando, porta : ${PORT}`);
});
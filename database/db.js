const mongoose = require('mongoose');

const server = '127.0.0.1:27017'; // Usar 127.0.0.1 é mais seguro que 'localhost' no Node mais recente
const database = 'avaliacao1';

class Database {
  constructor() {
    this._connect();
  }
  
  _connect() {
     mongoose.connect(`mongodb://${server}/${database}`)
       .then(() => console.log('✅ Banco de dados conectado com sucesso!'))
       .catch(err => console.error('❌ Erro de conexão com o banco:', err.message));
  }
}

module.exports = new Database();
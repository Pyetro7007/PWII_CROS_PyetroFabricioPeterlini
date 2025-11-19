// 1. Importa o Express e o middleware 'cors'
// O 'cors' é uma biblioteca popular para facilitar a configuração do CORS no Express.
const express = require('express');
const cors = require('require'); // Certifique-se de instalar: npm install cors
 
const app = express();
const PORT = 8080;

// 2. Configuração do CORS
// Define as opções de CORS para permitir acesso apenas de uma origem específica.
const corsOptions = {
    // A ORIGEM QUE ESTÁ PERMITIDA a acessar este recurso.
    // Se o seu frontend estiver em http://localhost:3000, você define isso aqui.
    origin: 'http://localhost:3000',
   
    // Métodos HTTP que a origem permitida pode usar.
    methods: 'GET,POST',
   
    // Indica se credenciais (cookies, headers de autorização) podem ser enviadas.
    credentials: true,
   
    // Cabeçalhos que a origem pode enviar.
    allowedHeaders: ['Content-Type', 'Authorization'],
};
 
// 3. Aplica o middleware CORS com as opções definidas
// Este middleware adicionará os cabeçalhos de resposta CORS necessários.
app.use(cors(corsOptions));
 
// Rota de exemplo
app.get('/dados', (req, res) => {
    // 4. Se a requisição chegou aqui, o CORS já foi verificado e permitido pelo middleware.
    console.log(`Requisição recebida de: ${req.headers.origin}`);
    res.json({ mensagem: "Dados confidenciais da API", timestamp: new Date() });
});
 
// Inicializa o servidor
app.listen(PORT, () => {
    console.log(`Backend rodando em http://localhost:${PORT}`);
    console.log(`Acesso permitido apenas para a origem: ${corsOptions.origin}`);
});

/*
Para testar:
1. Instale as dependências: npm init -y && npm install express cors
2. Execute: node server.js
*/
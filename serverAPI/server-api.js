// Iniciar servidor: node server-api.js

const express = require('express'); // npm install express
const cors = require('cors'); // npm install cors
const aplicativo = express();

// Middleware para processar JSON
aplicativo.use(express.json());

// Ativação do recurso CORS para possibilitar a comunição com outros serviços de domínios distintos.
aplicativo.use(cors());

let frutas = [
    { id: 1, nome: 'Maçã', preco: 4.50, estoque: 150 },
    { id: 2, nome: 'Banana', preco: 2.80, estoque: 300 },
    { id: 3, nome: 'Laranja', preco: 3.20, estoque: 200 },
    { id: 4, nome: 'Uva', preco: 8.90, estoque: 50 },
    { id: 5, nome: 'Morango', preco: 12.00, estoque: 40 },
    { id: 6, nome: 'Manga', preco: 5.50, estoque: 80 },
    { id: 7, nome: 'Abacaxi', preco: 7.00, estoque: 60 },
    { id: 8, nome: 'Pera', preco: 6.50, estoque: 90 },
    { id: 9, nome: 'Melancia', preco: 15.00, estoque: 25 },
    { id: 10, nome: 'Kiwi', preco: 18.50, estoque: 30 }
];

// localhost:3005/minha-api/usuarios
aplicativo.get('/minha-api/frutas', (req, res) => {
    res.json(frutas);
});

// // localhost:3005/minha-api/usuarios/3
// aplicativo.get('/minha-api/usuarios/:id',
//     (req, res) => {
//         const u = usuarios.find(k => k.id === parseInt(req.params.id));
//         res.json(u);
// });

// // Como criar um usuário
// aplicativo.post(
//     '/minha-api/inserir',
//     (req, res) => {
//         const novo_usuario = {
//             id: usuarios.length + 1,
//             nome: req.body.novoNome,
//             idade: req.body.novoIdade
//         }
//         usuarios.push(novo_usuario);
//         res.status(201).json(novo_usuario);
//     }
// );

// Inicializar o servidor na porta 3005
aplicativo.listen(3005,() => {
    console.log('A API está em execução na porta 3005!'); }
);
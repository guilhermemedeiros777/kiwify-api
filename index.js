const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const usuarios = [];

// WEBHOOK DA KIWIFY
app.post("/webhook/kiwify", (req, res) => {
  const customer = req.body.Customer || req.body.customer;

  if (!customer) return res.sendStatus(400);

  usuarios.push({
    nome: customer.full_name,
    email: customer.email,
    cpf: customer.cpf,
    celular: customer.phone,
    emailValidado: true,
    celularValidado: true,
    treinosConcluidos: 0,
    progressoSemanal: [0,0,0,0,0,0,0]
  });

  console.log("Compra registrada:", customer.email);
  res.sendStatus(200);
});

// LOGIN (email OU cpf OU celular)
app.post("/verificarCompra", (req, res) => {
  const { login } = req.body;

  const usuario = usuarios.find(u =>
    u.email === login || u.cpf === login || u.celular === login
  );

  res.json({ compraValida: !!usuario, usuario });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("API rodando na porta", PORT));

//module.exports = app;*/

const express = require("express");
const clientesRoutes = require("./routes/clientesRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

//Midllewares
app.use(express.json());

//Rota Raiz:

app.get("/", (req,res) => {
    res.json({
        mensagem: "API DE CLIENTES",
        versao: "1.0.0",
        endpoints: {
            listartodos: "GET/clientes", 
            buscarPorID: "GET/clientes/:id",
        }
    }) 
})

app.use("/clientes", clientesRoutes);
app.use((req,res) => {
    res.status(404).json({
        sucesso: false,
        mensagem: "Deu ruim meu amigo",
    })
})

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta${PORT}`)
})

module.exports = app;
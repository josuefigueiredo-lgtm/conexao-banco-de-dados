// server.js

const express = require("express");
const cors = require("cors");

const { createClient } = require("@supabase/supabase-js");

const app = express();

app.use(cors());
app.use(express.json());

const SUPABASE_URL = "https://razfvcrhrgcuxfrkdhnq.supabase.co/";
const SUPABASE_KEY = "sb_secret_tytIpDR0wkMyTWIB1FNG1g_mbrpn4X-";

const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

app.get("/", (req, res) => {
    res.send("Servidor funcionando!");
});

app.get("/alunos", async (req, res) => {

    const { data, error } = await supabase
        .from("alunos")
        .select("*");

    if (error) {
        res.status(500).json(error);
    } else {
        res.json(data);
    }

});

app.post("/alunos", async (req, res) => {

    const { id, nome } = req.body;

    const { data, error } = await supabase
        .from("alunos")
        .insert([
            {
                id: id,
                nome: nome,
                created_at: new Date(),
                }
        ]);

    if (error) {
        res.status(500).json(error);
    } else {
        res.json({
            mensagem: "Aluno cadastrado com sucesso!"
        });
    }

});

// ============================
// EXCLUIR ALUNO
// ============================

app.delete("/alunos/:id", async (req, res) => {

    const id = req.params.id;

    const { error } = await supabase
        .from("alunos")
        .delete()
        .eq("id", id);

    if (error) {
        res.status(500).json(error);
    } else {
        res.json({
            mensagem: "Aluno excluído!"
        });
    }

});

// ============================
// PORTA DO SERVIDOR
// ============================

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
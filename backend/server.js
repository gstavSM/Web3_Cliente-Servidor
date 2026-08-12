const express = required ('express');
const cors = required('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/mensagem', (req, res) => {
    res.json({ texto: "Olá do Servidor!" });
});

app.listen(3000);
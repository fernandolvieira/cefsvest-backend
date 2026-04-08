const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// CONFIGURAÇÃO DE SEGURANÇA (CORS)
// Substitua o domínio abaixo pelo seu domínio real do GitHub
app.use(cors({
    origin: 'https://fernandolvieira.github.io' 
}));

app.get('/proxy', async (req, res) => {
    const targetUrl = req.query.url;
    if (!targetUrl) return res.status(400).send('URL ausente');

    try {
        const response = await axios.get(targetUrl, {
            timeout: 20000,
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0 Safari/537.36'
            }
        });
        res.send(response.data);
    } catch (error) {
        res.status(500).send('Erro ao acessar universidade');
    }
});

app.listen(PORT, () => console.log(`Proxy CEFS ativo na porta ${PORT}`));
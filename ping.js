const https = require('https');

// A variável BACKEND_URL deve ser configurada no painel do Render
// Ela deve apontar para o /health do backend (ex: https://teu-app.onrender.com/health)
const url = process.env.BACKEND_URL;

if (!url) {
    console.error(' ERRO: A variável de ambiente BACKEND_URL não está definida.');
    process.exit(1);
}

console.log(`[${new Date().toISOString()}] Iniciando ping para: ${url}`);

https.get(url, (res) => {
    let data = '';
    
    res.on('data', (chunk) => {
        data += chunk;
    });

    res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
            console.log(` SUCESSO: Status ${res.statusCode} | Resposta: ${data}`);
        } else {
            console.error(` FALHA: Status ${res.statusCode} | Resposta: ${data}`);
        }
    });

}).on('error', (err) => {
    console.error(` ERRO AO CONECTAR: ${err.message}`);
});

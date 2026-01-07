const express = require('express');
const app = express();
const path = require('path');

app.use(express.urlencoded({ extended: true}));
app.use(express.json());

app.use(express.static(path.join(__dirname,'..')));

app.get('/',(req, res) => {
    res.sendFile(path.join(__dirname, '..', 'ayupermata sari', 'index.html'));
});

app.get('/api/info', (req, res) => {
    res.json({
        pesan: "Halo dari server.js",
        waktu: new Date().toISOString()
    });
});
app.listen(3011, () => {
    console.log("Server Jalan di http://localhost:3011")
});
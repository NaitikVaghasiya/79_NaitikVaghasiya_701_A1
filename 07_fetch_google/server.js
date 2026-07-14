const express = require('express');
const app = express();
const PORT = 3007;

app.get('/google', async (req, res) => {
    try {
        const response = await fetch('https://www.google.com');
        if (!response.ok) {
            throw new Error(`Status: ${response.status}`);
        }
        const html = await response.text();
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.send(html);
    } catch (error) {
        res.status(500).send('Error fetching Google page: ' + error.message);
    }
});

app.get('/', (req, res) => {
    res.send('<h1>Google Fetcher</h1><p>Visit <a href="/google">/google</a> route to view Google homepage.</p>');
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

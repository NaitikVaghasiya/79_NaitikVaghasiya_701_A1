const express = require('express');
const app = express();
const PORT = 3008;

app.get('/', (req, res) => {
    res.send('<h1>Task 8 Scripts Server</h1><p>Server running successfully.</p>');
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

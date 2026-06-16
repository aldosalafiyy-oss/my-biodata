const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Route for home page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Route for CV page
app.get('/cv', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'cv.html'));
});

// Route for downloading CV
app.get('/download-cv', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'cv.html'));
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
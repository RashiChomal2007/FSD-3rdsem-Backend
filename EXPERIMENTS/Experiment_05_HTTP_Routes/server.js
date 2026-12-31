const express = require('express');

const app = express();
const PORT = 5000;

app.use(express.json());

// GET route
app.get('/', (req, res) => {
    res.send('Welcome to Express HTTP Routes!');
});

// GET route
app.get('/student', (req, res) => {
    res.json({
        id: 1,
        name: 'Rashi',
        course: 'B.Tech CSE'
    });
});

// POST route
app.post('/student', (req, res) => {
    res.json({
        message: 'Student data received successfully',
        data: req.body
    });
});

// PUT route
app.put('/student/:id', (req, res) => {
    res.json({
        message: `Student ${req.params.id} updated successfully`,
        updatedData: req.body
    });
});

// DELETE route
app.delete('/student/:id', (req, res) => {
    res.json({
        message: `Student ${req.params.id} deleted successfully`
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
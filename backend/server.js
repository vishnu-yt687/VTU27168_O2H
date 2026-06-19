require('dotenv').config();
const express = require('express');
const cors = require('cors');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api', taskRoutes);

// Base route for testing
app.get('/', (req, res) => {
    res.send('Mini Project Management Portal API is running.');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

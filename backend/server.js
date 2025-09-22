const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const categoryRoutes = require('./routes/categories');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use('/api/categories', categoryRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, 'localhost', () => console.log(`Server running on http://localhost:${PORT}`));
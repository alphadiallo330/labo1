const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const searchRoutes = require('./routes/search');
const generateRoutes = require('./routes/generate');
const crudRoutes = require('./routes/crud');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/search', searchRoutes);
app.use('/generate', generateRoutes);
app.use('/crud', crudRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
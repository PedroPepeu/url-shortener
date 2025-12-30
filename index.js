// index.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const urlController = require('./controllers/urlController');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/urlshortener')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('DB Error:', err));

app.post('/shorten', urlController.createShortUrl);

app.get('/shorten/:shortCode', urlController.getUrl);

app.put('/shorten/:shortCode', urlController.updateUrl);

app.delete('/shorten/:shortCode', urlController.deleteUrl);

app.get('/shorten/:shortCode/stats', urlController.getUrlStats);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

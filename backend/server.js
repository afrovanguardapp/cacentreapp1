const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('DB connected'))
  .catch(err => console.log('Error: ' + err));

app.use('/api/members', require('./routes/members'));
app.use('/api/import', require('./routes/import'));
app.use('/api/pdf', require('./routes/pdf'));

app.listen(process.env.PORT, () => console.log('Server running on port ' + process.env.PORT));
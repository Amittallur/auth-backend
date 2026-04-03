const express = require('express');
const cors = require('cors');
const app = express();
const { config } = require('dotenv');
config();
const port = process.env.PORT ;
const authRoutes = require('./src/routes/auth.route');

app.use(cors());
app.use(express.json());



app.use('/api/auth', authRoutes);


app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

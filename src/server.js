require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');

// Database Connection
connectDB();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server ${process.env.NODE_ENV} rejimində, ${PORT} portunda işləyir`);
});
import express from 'express';
import 'dotenv/config';
import routes from './routes/routes.js';
import connectDB from './db/connect.js';
import bodyParser from 'body-parser';

const app = express()

app.use(bodyParser.json());
app.use('/api/v1/employees', routes)

const PORT = process.env.PORT || 5000
// app.listen(PORT, () => console.log(`Listening on port: ${PORT}`))

const init = async () => {
    try {
        await connectDB(process.env.DB);
        console.log("✅ Connected to MongoDB database");
        app.listen(PORT, () => console.log(`Listening on port: ${PORT}`));
    }   
    catch (err) {
        console.error("❌ Connection error:", err.message);
    }
}
const express = require('express');
const mongodb = require('mongodb').MongoClient
const dotenv = require('dotenv');
dotenv.config();

const app = express();

connectToDB = async () => {
    try {
        const client = await mongodb.connect(connectionString);
        db = client.db();
        console.log('Connected to mongoDB');
    } catch (error) {
        console.error('Failed to connect to mongoDB', error);
    }
        return db;
}

const user = process.env.MONGO_USER;
const password = process.env.MONGO_PASSWORD;
const host = process.env.MONGO_HOST;
const port = process.env.MONGO_PORT;
const database = process.env.MONGO_DB;
let db = connectToDB(), connectionString = `mongodb://${user}:${password}@${host}:${port}/${database}`;
db = connectToDB(connectionString);

app.listen(3000, () => {
    console.log('Server is running on port 3000');
}); 

// const mongoose = require("mongoose");

// const mongoURL = 'mongodb://localhost:27017/hotels' ///Replace  'mudatabase' with  your database name


// mongoose.connect(mongoURL, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true
// })


// const db = mongoose.connection;

// db.on('connected', () => {
//     console.log('Connected to MongoDB Server');

// })

// db.on('error', (err) => {
//     console.log('MongoDB connection error', err);

// })

// db.on('disconnected', () => {
//     console.log('MongoDB Disconnected');

// })

// module.exports = db;


const mongoose = require("mongoose");

const mongoURL = 'mongodb://localhost:27017/hotels';

mongoose.connect(mongoURL)
  .then(() => console.log("Connected to MongoDB Server"))
  .catch(err => console.log("MongoDB connection error", err));

const db = mongoose.connection;

db.on('disconnected', () => {
    console.log("MongoDB Disconnected");
});

module.exports = db;

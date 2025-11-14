// const mongoose = require('mongoose');


// // const DB_URL = process.env.DB_URL;
// const DB_URL = process.env.DB_URL;

// mongoose.connect(DB_URL)
//     .then(() => {
//         console.log('MongoDB is Connected...');
//     }).catch((err) => {
//         console.log('MongoDB Conn Error...', err);
//     })


const mongoose = require('mongoose');

const DB_URL = "mongodb+srv://rsrohit:rsrohit@cluster0.pmak1xe.mongodb.net/?appName=Cluster0";

mongoose.connect(DB_URL)
    .then(() => {
        console.log('MongoDB is Connected...',);
    })
    .catch((err) => {
        console.log('MongoDB Conn Error...', err);
    });

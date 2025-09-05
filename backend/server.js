var express = require('express');
var server = express();
var routes = require('./routes/routes');
var mongoose = require('mongoose');
const cors = require('cors');

CONNECTING_STRING = "mongodb+srv://employee:employee@cluster0.xdmsqgp.mongodb.net/"

async function connectDB() {
    try {
        await mongoose.connect(CONNECTING_STRING, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log("DB Connectedddd!!!!!!!!!!!");
    } catch (error) {
        console.log("DB connection error:", error);
    }
}

connectDB();

server.use(cors());
server.use(express.json());
server.use(routes);

server.listen(8000,function check(error)
{
    if(error)
    {
        console.log("errorr")
    }
    else
    {
        console.log("startedddddd")
    }
});
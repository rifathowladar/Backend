const mongoose = require("mongoose");

const database = async () => {
  // Connect MongoDB database
  await mongoose.connect(process.env.MONGO_URI).then(()=>{console.log('Database connected')})
};

module.exports = database;
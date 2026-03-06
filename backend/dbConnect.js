const mongoose = require('mongoose');

const dbConnect = () =>{
    mongoose.connect(process.env.MONGODB_URI, {  
}).then(() => {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.error('Error connecting to MongoDB:', err);
});
}

module.exports = dbConnect;
const mongoose = require('mongoose');
const {Schema} = mongoose;

const movieSchema = new Schema({
    name: {type: String, required: true},
    img: {type: String, required: true},
    year: {type: String, required: true},
    rating: {type: String, required: true},
    genre: {type: Array, required: true},
})

module.exports = mongoose.model('movie', movieSchema);
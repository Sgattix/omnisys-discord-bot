const mongoose = require ('mongoose')

const reqString = {
    type: String,
    required: true
}

const welcomeSchema = new mongoose.Schema({
    _id: reqString,
    channelID: reqString,
    text: reqString
})

const name = 'welcome'

module.exports = mongoose.models[name] || mongoose.model(name, welcomeSchema)
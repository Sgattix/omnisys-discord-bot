import mongoose, { Schema } from 'mongoose'

const reqString = {
    type: String,
    required: true
}

const welcomeSchema = new Schema({
    _id: reqString,
    channelID: reqString,
    text: reqString
})

const name = 'welcome-messages'
export default mongoose.models[name] ||
 mongoose.model(name, welcomeSchema, name)
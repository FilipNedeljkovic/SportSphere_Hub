import mongoose from "mongoose";

const Schema = mongoose.Schema

let OpremaSchema = new Schema({
    id: {
        unique: true,
        type: String
    },
    sport: String,
    slika: File,
    naziv: String,
    cena: Number,
    stanje: Number
})

export default mongoose.model("OpremaModel", OpremaSchema, "oprema")
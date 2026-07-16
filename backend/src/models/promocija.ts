import mongoose from "mongoose";

const Schema = mongoose.Schema

let PromocijaSchema = new Schema({
    id: {
        type: String,
        unique: true
    },
    naziv: String,
    objekat: String,
    pib_objekta: Number,
    sport: String,
    pocetak: Date,
    kraj: Date,
    tip: String,
    popust: Number
})

export default mongoose.model("PromocijaModel", PromocijaSchema, "promocije")
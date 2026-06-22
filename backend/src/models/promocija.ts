import mongoose from "mongoose";

const Schema = mongoose.Schema

let PromocijaSchema = new Schema({
    naziv: String,
    objekat: String,
    mb_objekta: Number,
    pocetak: Date,
    kraj: Date,
    popust_procenat: Number,
    popust_fiksni: Number
})

export default mongoose.model("PromocijaModel", PromocijaSchema, "promocije")
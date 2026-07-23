import mongoose from "mongoose";

const Schema = mongoose.Schema

let TrenerSchema = new Schema({
    id: {
        unique: true,
        type: String
    },
    ime: String,
    prezime: String,
    specijalizacija: String,
    sport: String,
    prosecna_ocena: Number,
    satnica: Number,
    objekti: [{
        naziv: String, 
        grad: String,
        pib: Number
    }]
})

export default mongoose.model("TrenerModel", TrenerSchema, "treneri")
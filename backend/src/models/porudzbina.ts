import mongoose from "mongoose";

const Schema = mongoose.Schema

let PorudzbinaSchema = new Schema({
    id: {
        unique: true,
        type: String
    },
    oprema: [{
        naziv: String, 
        sport: String, 
        kolicina: Number, 
        cena: Number
    }],
    status: String,
    narucilac: String,
    pib_objekta: Number,
    datum_narucivanja: Date
})

export default mongoose.model("PorudzbinaModel", PorudzbinaSchema, "porudzbine")
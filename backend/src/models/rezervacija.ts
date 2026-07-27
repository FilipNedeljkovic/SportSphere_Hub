import mongoose from "mongoose";

const Schema = mongoose.Schema

let RezervacijaSchema = new Schema({
    id: {
        unique: true,
        type: String
    },
    sportista: String,
    objekat: String,
    grad: String,
    teren: String,
    pib: Number,
    tip: String,
    sport: String,
    od: Date,
    do: Date,
    status: String,
    id_trenera: String
})

export default mongoose.model("RezervacijaModel", RezervacijaSchema, "rezervacije")
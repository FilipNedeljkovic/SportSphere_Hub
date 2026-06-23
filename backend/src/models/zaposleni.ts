import mongoose from "mongoose";

const Schema = mongoose.Schema

let ZaposleniSchema = new Schema({
    korisnicko_ime: String,
    lozinka: String,
    ime: String,
    prezime: String,
    telefon: String,
    email: String,
    naziv_sportskog_objekta: String,
    matticni_broj: String,
    PIB: Number,
    status: String
})

export default mongoose.model("ZaposleniModel", ZaposleniSchema, "zaposleni")
import mongoose from "mongoose";

const Schema = mongoose.Schema

let ZaposleniSchema = new Schema({
    korisnicko_ime: {
        type: String,
        unique: true
    },
    lozinka: String,
    ime: String,
    prezime: String,
    telefon: String,
    email: {
        type: String,
        unique: true
    },
    naziv_sportskog_objekta: String,
    maticni_broj: {
        type: String,
        unique: true
    },
    PIB: Number,
    status: String,
    profilna: File,
    sportovi: Array<String>
})

export default mongoose.model("ZaposleniModel", ZaposleniSchema, "zaposleni")
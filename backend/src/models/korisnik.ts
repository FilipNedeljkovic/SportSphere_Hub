import mongoose from "mongoose";

const Schema = mongoose.Schema

let KorisnikSchema = new Schema({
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
    tip: String,
    sportovi: Array<String>,
    rok: Date,
    rezervacije: [{
        objekat: String,
        grad: String,
        teren: String,
        tip: String,
        sport: String,
        od: Date,
        do: Date,
        status: String
    }],
    odabrani_oglasi: [{
        id: Number,
        status: String
    }]
})

export default mongoose.model("KorisnikModel", KorisnikSchema, "korisnici")